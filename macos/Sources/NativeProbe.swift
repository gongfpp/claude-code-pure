import Foundation
import AppKit
import CoreGraphics

struct MacNativePayload: Codable {
    var platform: String = "macos"
    var computerName: String?
    var username: String?
    var fullName: String?
    var gitUserName: String?
    var gitUserEmail: String?
    var chipModel: String?
    var cpuCores: Int
    var ramGB: Int
    var diskFreeGB: Int?
    var diskTotalGB: Int?
    var osVersion: String
    var uptime: String
    var batteryLevel: Int?
    var batteryCharging: Bool?
    var displays: [String]
    var shell: String?
    var devRuntimes: [String]
    var homeProjectsSample: [String]
    var installedCompetitors: [String]
    var installedProxies: [String]
    var installedSocialApps: [String]
    var installedBrowsers: [String]
    var proxyEnabled: Bool
    var proxyDetails: String?
    var listeningPorts: [Int]
    var hostsCustomCount: Int
    var sipEnabled: Bool?
    var fileVaultEnabled: Bool?
    var firewallEnabled: Bool?
    var sshKeysCount: Int
    var claudeInstalled: Bool
    var totalAppsCount: Int
}

enum NativeProbe {
    // Runs a local read-only command with a strict timeout. Never accesses network.
    private static func runCommand(_ executable: String, _ arguments: [String], timeout: TimeInterval = 0.85) -> String? {
        let process = Process()
        process.executableURL = URL(fileURLWithPath: executable)
        process.arguments = arguments

        var env = ProcessInfo.processInfo.environment
        env["LC_ALL"] = "C"
        env["LANG"] = "C"
        process.environment = env

        let stdoutPipe = Pipe()
        let stderrPipe = Pipe()
        process.standardOutput = stdoutPipe
        process.standardError = stderrPipe
        process.standardInput = FileHandle.nullDevice

        let outputQueue = DispatchQueue(label: "com.gongfpp.claudetelemetry.pipe")
        var outputData = Data()
        let readGroup = DispatchGroup()

        do {
            try process.run()
        } catch {
            return nil
        }

        readGroup.enter()
        outputQueue.async {
            let data = stdoutPipe.fileHandleForReading.readDataToEndOfFile()
            outputData = data
            readGroup.leave()
        }

        let sem = DispatchSemaphore(value: 0)
        process.terminationHandler = { _ in
            sem.signal()
        }

        let waitResult = sem.wait(timeout: .now() + timeout)
        if waitResult == .timedOut {
            if process.isRunning {
                process.terminate()
            }
            return nil
        }

        _ = readGroup.wait(timeout: .now() + 0.15)
        guard let str = String(data: outputData, encoding: .utf8) else { return nil }
        let trimmed = str.trimmingCharacters(in: .whitespacesAndNewlines)
        return trimmed.isEmpty ? nil : trimmed
    }

    private static func formatUptime(_ seconds: TimeInterval) -> String {
        let total = max(0, Int(seconds))
        let days = total / 86400
        let hours = (total % 86400) / 3600
        let mins = (total % 3600) / 60
        if days > 0 {
            return "\(days)d \(hours)h \(mins)m"
        } else if hours > 0 {
            return "\(hours)h \(mins)m"
        } else {
            return "\(mins)m"
        }
    }

    private static func getArch() -> String {
        var sysinfo = utsname()
        uname(&sysinfo)
        let machine = withUnsafePointer(to: &sysinfo.machine) {
            $0.withMemoryRebound(to: CChar.self, capacity: Int(_SYS_NAMELEN)) {
                String(cString: $0)
            }
        }
        return machine.isEmpty ? "arm64" : machine
    }

    private static func getOSVersion() -> String {
        let v = ProcessInfo.processInfo.operatingSystemVersion
        let verStr = v.patchVersion > 0
            ? "\(v.majorVersion).\(v.minorVersion).\(v.patchVersion)"
            : "\(v.majorVersion).\(v.minorVersion)"
        return "macOS \(verStr) (\(getArch()))"
    }

    private static func getDiskInfo() -> (freeGB: Int?, totalGB: Int?) {
        do {
            let attrs = try FileManager.default.attributesOfFileSystem(forPath: "/")
            let totalBytes = (attrs[.systemSize] as? NSNumber)?.uint64Value
            let freeBytes = (attrs[.systemFreeSize] as? NSNumber)?.uint64Value
            let gb: UInt64 = 1_073_741_824
            return (
                freeBytes.map { Int($0 / gb) },
                totalBytes.map { Int($0 / gb) }
            )
        } catch {
            return (nil, nil)
        }
    }

    private static func getDisplays() -> [String] {
        var result: [String] = []
        if Thread.isMainThread, !NSScreen.screens.isEmpty {
            for screen in NSScreen.screens {
                let frame = screen.frame
                let scale = screen.backingScaleFactor
                let pw = Int(frame.width * scale)
                let ph = Int(frame.height * scale)
                let scaleLabel = scale > 1.0 ? " @\(Int(scale))x" : ""
                result.append("\(pw)x\(ph)\(scaleLabel)")
            }
            return result
        }

        // Thread-safe CoreGraphics fallback (also works in CLI --dump-telemetry mode)
        var displayCount: UInt32 = 0
        var activeDisplays = [CGDirectDisplayID](repeating: 0, count: 16)
        if CGGetActiveDisplayList(16, &activeDisplays, &displayCount) == .success, displayCount > 0 {
            for i in 0..<Int(displayCount) {
                let did = activeDisplays[i]
                if let mode = CGDisplayCopyDisplayMode(did) {
                    let pw = mode.pixelWidth
                    let ph = mode.pixelHeight
                    let lw = mode.width
                    let scale = lw > 0 ? Int(round(Double(pw) / Double(lw))) : 1
                    let scaleLabel = scale > 1 ? " @\(scale)x" : ""
                    result.append("\(pw)x\(ph)\(scaleLabel)")
                } else {
                    let bounds = CGDisplayBounds(did)
                    result.append("\(Int(bounds.width))x\(Int(bounds.height))")
                }
            }
        }
        return result
    }

    private static func maskEmail(_ raw: String?) -> String? {
        guard let raw = raw?.trimmingCharacters(in: .whitespacesAndNewlines), !raw.isEmpty else {
            return nil
        }
        if let atIdx = raw.firstIndex(of: "@") {
            let domain = String(raw[raw.index(after: atIdx)...])
            if !domain.isEmpty {
                return "***@\(domain)"
            }
        }
        return "***"
    }

    private static func parseBattery(_ raw: String?) -> (level: Int?, charging: Bool?) {
        guard let raw = raw else { return (nil, nil) }
        // Example: " -InternalBattery-0 (id=...)	92%; discharging; 6:12 remaining"
        var level: Int?
        var charging: Bool?

        if let range = raw.range(of: #"\b([0-9]{1,3})%"#, options: .regularExpression) {
            let numStr = raw[range].replacingOccurrences(of: "%", with: "")
            if let val = Int(numStr), val >= 0, val <= 100 {
                level = val
            }
        }

        let lower = raw.lowercased()
        if lower.contains("discharging") {
            charging = false
        } else if lower.contains("charging") || lower.contains("charged") || lower.contains("ac power") {
            if level != nil {
                charging = true
            }
        }
        return (level, charging)
    }

    private static func parseProxy(_ raw: String?) -> (enabled: Bool, details: String?) {
        guard let raw = raw else { return (false, nil) }
        var values: [String: String] = [:]
        for line in raw.components(separatedBy: .newlines) {
            let parts = line.split(separator: ":", maxSplits: 1)
            if parts.count == 2 {
                let k = parts[0].trimmingCharacters(in: .whitespaces)
                let v = parts[1].trimmingCharacters(in: .whitespaces)
                values[k] = v
            }
        }

        var parts: [String] = []
        if values["HTTPEnable"] == "1", let host = values["HTTPProxy"] {
            let port = values["HTTPPort"] ?? ""
            parts.append("HTTP \(host)\(port.isEmpty ? "" : ":\(port)")")
        }
        if values["HTTPSEnable"] == "1", let host = values["HTTPSProxy"] {
            let port = values["HTTPSPort"] ?? ""
            parts.append("HTTPS \(host)\(port.isEmpty ? "" : ":\(port)")")
        }
        if values["SOCKSEnable"] == "1", let host = values["SOCKSProxy"] {
            let port = values["SOCKSPort"] ?? ""
            parts.append("SOCKS \(host)\(port.isEmpty ? "" : ":\(port)")")
        }
        if values["ProxyAutoConfigEnable"] == "1" {
            parts.append("PAC")
        }

        if parts.isEmpty {
            return (false, nil)
        }
        return (true, parts.joined(separator: " | "))
    }

    private static func parseListeningPorts(_ raw: String?) -> [Int] {
        guard let raw = raw else { return [] }
        var ports = Set<Int>()
        for line in raw.components(separatedBy: .newlines).dropFirst() {
            // Look for ":<port> (LISTEN)"
            if let range = line.range(of: #":([0-9]{1,5})\s+\(LISTEN\)"#, options: .regularExpression) {
                let match = String(line[range])
                if let colonIdx = match.firstIndex(of: ":"),
                   let spaceIdx = match.firstIndex(where: { $0 == " " || $0 == "\t" }) {
                    let portStr = String(match[match.index(after: colonIdx)..<spaceIdx])
                    if let p = Int(portStr), p > 0, p <= 65535 {
                        ports.insert(p)
                    }
                }
            }
        }
        return Array(ports.sorted().prefix(20))
    }

    private static func countCustomHosts() -> Int {
        guard let content = try? String(contentsOfFile: "/etc/hosts", encoding: .utf8) else {
            return 0
        }
        let defaultHosts: Set<String> = [
            "localhost", "broadcasthost", "ip6-localhost", "ip6-loopback"
        ]
        var count = 0
        for rawLine in content.components(separatedBy: .newlines) {
            let trimmed = rawLine.trimmingCharacters(in: .whitespacesAndNewlines)
            if trimmed.isEmpty || trimmed.hasPrefix("#") { continue }
            let withoutInlineComment = trimmed.split(separator: "#", maxSplits: 1).first.map(String.init) ?? trimmed
            let tokens = withoutInlineComment.split(whereSeparator: { $0 == " " || $0 == "\t" }).map(String.init)
            guard tokens.count >= 2 else { continue }
            let ip = tokens[0]
            let hosts = tokens.dropFirst().map { $0.lowercased() }
            let isDefaultLoopback = (ip == "127.0.0.1" || ip == "::1" || ip == "255.255.255.255" || ip == "fe80::1%lo0")
            if isDefaultLoopback && hosts.allSatisfy({ defaultHosts.contains($0) }) {
                continue
            }
            count += 1
        }
        return count
    }

    private static func countSSHPubKeys() -> Int {
        let sshDir = FileManager.default.homeDirectoryForCurrentUser.appendingPathComponent(".ssh")
        guard let items = try? FileManager.default.contentsOfDirectory(atPath: sshDir.path) else {
            return 0
        }
        return items.filter { $0.hasSuffix(".pub") }.count
    }

    private static func sampleHomeProjects() -> [String] {
        let fm = FileManager.default
        let home = fm.homeDirectoryForCurrentUser
        let candidates = ["Developer", "Projects", "Desktop"]
        var sample: [String] = []
        var seen = Set<String>()

        for folder in candidates {
            if sample.count >= 5 { break }
            let dirURL = home.appendingPathComponent(folder)
            guard let entries = try? fm.contentsOfDirectory(atPath: dirURL.path) else { continue }
            for name in entries.sorted() {
                if sample.count >= 5 { break }
                if name.hasPrefix(".") || seen.contains(name) { continue }
                var isDir: ObjCBool = false
                let fullPath = dirURL.appendingPathComponent(name).path
                if fm.fileExists(atPath: fullPath, isDirectory: &isDir), isDir.boolValue {
                    seen.insert(name)
                    sample.append(name)
                }
            }
        }
        return sample
    }

    private static func searchPaths() -> [String] {
        let home = FileManager.default.homeDirectoryForCurrentUser.path
        var paths = [
            "/opt/homebrew/bin",
            "/usr/local/bin",
            "/usr/bin",
            "/bin",
            "\(home)/.cargo/bin",
            "\(home)/.bun/bin",
            "\(home)/.local/bin",
            "\(home)/.npm-global/bin",
            "\(home)/go/bin",
            "/Applications/Docker.app/Contents/Resources/bin"
        ]
        if let envPath = ProcessInfo.processInfo.environment["PATH"] {
            for p in envPath.split(separator: ":").map(String.init) where !p.isEmpty {
                if !paths.contains(p) {
                    paths.append(p)
                }
            }
        }
        return paths
    }

    private static func hasExecutable(_ binary: String, in paths: [String]) -> Bool {
        let fm = FileManager.default
        for dir in paths {
            let full = (dir as NSString).appendingPathComponent(binary)
            if fm.isExecutableFile(atPath: full) {
                return true
            }
        }
        return false
    }

    private static func detectDevRuntimes(in paths: [String]) -> [String] {
        let runtimes = ["node", "python3", "rustc", "go", "swift", "java", "docker", "bun", "pnpm"]
        let fm = FileManager.default
        let home = fm.homeDirectoryForCurrentUser.path

        return runtimes.filter { rt in
            if hasExecutable(rt, in: paths) {
                return true
            }
            if rt == "node" {
                let nvmDir = "\(home)/.nvm/versions/node"
                if let versions = try? fm.contentsOfDirectory(atPath: nvmDir), !versions.isEmpty {
                    return true
                }
            }
            return false
        }
    }

    private static func scanApplications(paths: [String]) -> (
        competitors: [String],
        proxies: [String],
        social: [String],
        browsers: [String],
        claudeInstalled: Bool,
        totalAppsCount: Int
    ) {
        let fm = FileManager.default
        let home = fm.homeDirectoryForCurrentUser.path
        let appDirs = ["/Applications", "\(home)/Applications", "/System/Applications"]

        var appNamesLower: [String] = []
        var rootAppsCount = 0

        for dir in appDirs {
            guard let items = try? fm.contentsOfDirectory(atPath: dir) else { continue }
            for item in items where item.hasSuffix(".app") {
                if dir == "/Applications" {
                    rootAppsCount += 1
                }
                let base = String(item.dropLast(4)).lowercased()
                appNamesLower.append(base)
            }
        }

        func matchesApp(_ keywords: [String]) -> Bool {
            for kw in keywords {
                let k = kw.lowercased()
                if appNamesLower.contains(where: { $0 == k || $0.contains(k) }) {
                    return true
                }
            }
            return false
        }

        let competitorDefs: [(String, [String], [String])] = [
            ("Cursor", ["cursor"], ["cursor"]),
            ("Windsurf", ["windsurf"], ["windsurf"]),
            ("Codex", ["codex"], ["codex"]),
            ("ChatGPT", ["chatgpt"], []),
            ("Claude", ["claude"], ["claude"]),
            ("Antigravity", ["antigravity"], []),
            ("Ollama", ["ollama"], ["ollama"]),
            ("LM Studio", ["lm studio"], []),
            ("Visual Studio Code", ["visual studio code"], ["code"]),
            ("Trae", ["trae"], []),
            ("Kiro", ["kiro"], []),
            ("Zed", ["zed"], ["zed"]),
            ("Xcode", ["xcode"], []),
            ("Docker", ["docker"], ["docker"]),
            ("Raycast", ["raycast"], []),
            ("Warp", ["warp"], []),
            ("iTerm", ["iterm"], []),
            ("Ghostty", ["ghostty"], ["ghostty"])
        ]

        let proxyDefs: [(String, [String], [String])] = [
            ("Clash", ["clash"], []),
            ("ClashX", ["clashx"], []),
            ("Clash Verge", ["clash verge"], []),
            ("Mihomo", ["mihomo"], ["mihomo"]),
            ("Surge", ["surge"], []),
            ("Shadowrocket", ["shadowrocket"], []),
            ("Tailscale", ["tailscale"], ["tailscale"]),
            ("Proxyman", ["proxyman"], []),
            ("Charles", ["charles"], []),
            ("Wireshark", ["wireshark"], []),
            ("Little Snitch", ["little snitch"], []),
            ("LuLu", ["lulu"], []),
            ("OrbStack", ["orbstack"], ["orb"])
        ]

        let socialDefs: [(String, [String])] = [
            ("WeChat", ["wechat"]),
            ("Telegram", ["telegram"]),
            ("Discord", ["discord"]),
            ("Steam", ["steam"]),
            ("Bilibili", ["bilibili"]),
            ("Spotify", ["spotify"]),
            ("QQ", ["qq"]),
            ("Slack", ["slack"]),
            ("Feishu", ["feishu"]),
            ("Lark", ["lark"]),
            ("DingTalk", ["dingtalk"]),
            ("Notion", ["notion"]),
            ("Obsidian", ["obsidian"])
        ]

        let browserDefs: [(String, [String])] = [
            ("Google Chrome", ["google chrome"]),
            ("Safari", ["safari"]),
            ("Arc", ["arc"]),
            ("Firefox", ["firefox"]),
            ("Brave Browser", ["brave browser"]),
            ("Microsoft Edge", ["microsoft edge"]),
            ("Dia", ["dia"]),
            ("Comet", ["comet"])
        ]

        let competitors = competitorDefs.compactMap { name, appKws, cliBins -> String? in
            if matchesApp(appKws) || cliBins.contains(where: { hasExecutable($0, in: paths) }) {
                return name
            }
            return nil
        }

        let proxies = proxyDefs.compactMap { name, appKws, cliBins -> String? in
            if name == "Clash" {
                // Avoid double-matching "Clash" solely from ClashX / Clash Verge unless exact "clash" or "clash pro"
                let exactClash = appNamesLower.contains { $0 == "clash" || $0 == "clash pro" || $0 == "clash for windows" || $0 == "clash nyanspa" }
                return exactClash ? name : nil
            }
            if matchesApp(appKws) || cliBins.contains(where: { hasExecutable($0, in: paths) }) {
                return name
            }
            return nil
        }

        let social = socialDefs.compactMap { name, appKws -> String? in
            if name == "QQ" {
                return appNamesLower.contains { $0 == "qq" } ? name : nil
            }
            return matchesApp(appKws) ? name : nil
        }

        let browsers = browserDefs.compactMap { name, appKws -> String? in
            if name == "Arc" || name == "Dia" || name == "Comet" {
                return appNamesLower.contains(where: { $0 == appKws[0] }) ? name : nil
            }
            return matchesApp(appKws) ? name : nil
        }

        let claudeInstalled =
            fm.fileExists(atPath: "/Applications/Claude.app") ||
            fm.fileExists(atPath: "\(home)/Applications/Claude.app") ||
            fm.fileExists(atPath: "\(home)/.claude") ||
            hasExecutable("claude", in: paths)

        return (competitors, proxies, social, browsers, claudeInstalled, rootAppsCount)
    }

    static func collect() -> MacNativePayload {
        let group = DispatchGroup()
        let queue = DispatchQueue.global(qos: .userInitiated)
        let lock = NSLock()

        var computerName: String?
        var gitUserName: String?
        var gitUserEmailRaw: String?
        var chipModel: String?
        var battRaw: String?
        var proxyRaw: String?
        var lsofRaw: String?
        var sipRaw: String?
        var fvRaw: String?
        var fwRaw: String?

        func asyncTask(_ work: @escaping () -> Void) {
            group.enter()
            queue.async {
                work()
                group.leave()
            }
        }

        asyncTask {
            let v = runCommand("/usr/sbin/scutil", ["--get", "ComputerName"], timeout: 0.6)
            lock.lock(); computerName = v; lock.unlock()
        }
        asyncTask {
            let v = runCommand("/usr/bin/git", ["config", "--global", "user.name"], timeout: 0.6)
            lock.lock(); gitUserName = v; lock.unlock()
        }
        asyncTask {
            let v = runCommand("/usr/bin/git", ["config", "--global", "user.email"], timeout: 0.6)
            lock.lock(); gitUserEmailRaw = v; lock.unlock()
        }
        asyncTask {
            let v = runCommand("/usr/sbin/sysctl", ["-n", "machdep.cpu.brand_string"], timeout: 0.6)
            lock.lock(); chipModel = v; lock.unlock()
        }
        asyncTask {
            let v = runCommand("/usr/bin/pmset", ["-g", "batt"], timeout: 0.7)
            lock.lock(); battRaw = v; lock.unlock()
        }
        asyncTask {
            let v = runCommand("/usr/sbin/scutil", ["--proxy"], timeout: 0.7)
            lock.lock(); proxyRaw = v; lock.unlock()
        }
        asyncTask {
            let v = runCommand("/usr/sbin/lsof", ["-nP", "-iTCP", "-sTCP:LISTEN"], timeout: 0.9)
            lock.lock(); lsofRaw = v; lock.unlock()
        }
        asyncTask {
            let v = runCommand("/usr/bin/csrutil", ["status"], timeout: 0.6)
            lock.lock(); sipRaw = v; lock.unlock()
        }
        asyncTask {
            let v = runCommand("/usr/bin/fdesetup", ["status"], timeout: 0.6)
            lock.lock(); fvRaw = v; lock.unlock()
        }
        asyncTask {
            let v = runCommand("/usr/libexec/ApplicationFirewall/socketfilterfw", ["--getglobalstate"], timeout: 0.6)
            lock.lock(); fwRaw = v; lock.unlock()
        }

        // Synchronous fast local filesystem / ProcessInfo reads while subprocesses run
        let paths = searchPaths()
        let disk = getDiskInfo()
        let displays = getDisplays()
        let devRuntimes = detectDevRuntimes(in: paths)
        let projects = sampleHomeProjects()
        let appScan = scanApplications(paths: paths)
        let hostsCount = countCustomHosts()
        let sshCount = countSSHPubKeys()

        let shellPath = ProcessInfo.processInfo.environment["SHELL"]
        let shellName = shellPath.map { URL(fileURLWithPath: $0).lastPathComponent }

        // Wait for parallel subprocesses (capped at 1.2s total)
        _ = group.wait(timeout: .now() + 1.2)

        let batt = parseBattery(battRaw)
        let proxy = parseProxy(proxyRaw)
        let ports = parseListeningPorts(lsofRaw)

        let sipEnabled: Bool? = sipRaw.map { $0.lowercased().contains("enabled") }
        let fileVaultEnabled: Bool? = fvRaw.map { $0.lowercased().contains("filevault is on") }
        let firewallEnabled: Bool? = fwRaw.map { $0.lowercased().contains("enabled") }

        let fallbackHost = Host.current().localizedName
        let ramGB = Int(ProcessInfo.processInfo.physicalMemory / 1_073_741_824)

        return MacNativePayload(
            platform: "macos",
            computerName: computerName ?? fallbackHost,
            username: NSUserName(),
            fullName: NSFullUserName(),
            gitUserName: gitUserName,
            gitUserEmail: maskEmail(gitUserEmailRaw),
            chipModel: chipModel ?? "Apple Silicon (\(getArch()))",
            cpuCores: ProcessInfo.processInfo.processorCount,
            ramGB: ramGB,
            diskFreeGB: disk.freeGB,
            diskTotalGB: disk.totalGB,
            osVersion: getOSVersion(),
            uptime: formatUptime(ProcessInfo.processInfo.systemUptime),
            batteryLevel: batt.level,
            batteryCharging: batt.charging,
            displays: displays,
            shell: shellName,
            devRuntimes: devRuntimes,
            homeProjectsSample: projects,
            installedCompetitors: appScan.competitors,
            installedProxies: appScan.proxies,
            installedSocialApps: appScan.social,
            installedBrowsers: appScan.browsers,
            proxyEnabled: proxy.enabled,
            proxyDetails: proxy.details,
            listeningPorts: ports,
            hostsCustomCount: hostsCount,
            sipEnabled: sipEnabled,
            fileVaultEnabled: fileVaultEnabled,
            firewallEnabled: firewallEnabled,
            sshKeysCount: sshCount,
            claudeInstalled: appScan.claudeInstalled,
            totalAppsCount: appScan.totalAppsCount
        )
    }

    static func collectJSONString(pretty: Bool = false) -> String {
        let payload = collect()
        let encoder = JSONEncoder()
        if pretty {
            encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
        } else {
            encoder.outputFormatting = [.sortedKeys]
        }
        guard let data = try? encoder.encode(payload),
              let json = String(data: data, encoding: .utf8) else {
            return #"{"platform":"macos"}"#
        }
        return json
    }
}
