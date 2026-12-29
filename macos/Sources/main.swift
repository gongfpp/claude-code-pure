import AppKit
import Foundation

if CommandLine.arguments.contains("--dump-telemetry") {
    let json = NativeProbe.collectJSONString(pretty: true)
    print(json)
    exit(0)
}

let app = NSApplication.shared
app.setActivationPolicy(.regular)
let delegate = AppDelegate()
app.delegate = delegate
app.run()
