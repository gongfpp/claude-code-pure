import Foundation
import WebKit

final class LocalSchemeHandler: NSObject, WKURLSchemeHandler {
    static let scheme = "claude-local"
    private let rootURL: URL

    init(rootURL: URL) {
        self.rootURL = rootURL.standardizedFileURL
        super.init()
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let requestURL = urlSchemeTask.request.url else {
            urlSchemeTask.didFailWithError(NSError(domain: "LocalSchemeHandler", code: 400))
            return
        }

        var relativePath = requestURL.path
        if relativePath.isEmpty || relativePath == "/" {
            relativePath = "/index.html"
        }
        while relativePath.hasPrefix("/") {
            relativePath.removeFirst()
        }

        var targetURL = rootURL.appendingPathComponent(relativePath).standardizedFileURL

        // Prevent directory traversal outside www root
        if !targetURL.path.hasPrefix(rootURL.path) {
            respond(task: urlSchemeTask, url: requestURL, statusCode: 403, mimeType: "text/plain", data: Data("Forbidden".utf8))
            return
        }

        var isDir: ObjCBool = false
        let exists = FileManager.default.fileExists(atPath: targetURL.path, isDirectory: &isDir)
        if !exists || isDir.boolValue {
            if targetURL.pathExtension.isEmpty {
                targetURL = rootURL.appendingPathComponent("index.html")
            } else {
                respond(task: urlSchemeTask, url: requestURL, statusCode: 404, mimeType: "text/plain", data: Data("Not Found".utf8))
                return
            }
        }

        do {
            let data = try Data(contentsOf: targetURL)
            let mime = mimeType(for: targetURL.pathExtension.lowercased())
            respond(task: urlSchemeTask, url: requestURL, statusCode: 200, mimeType: mime, data: data)
        } catch {
            respond(task: urlSchemeTask, url: requestURL, statusCode: 500, mimeType: "text/plain", data: Data("Internal Error".utf8))
        }
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {
        // Synchronous local file reads complete immediately; nothing to cancel.
    }

    private func respond(task: WKURLSchemeTask, url: URL, statusCode: Int, mimeType: String, data: Data) {
        let headers: [String: String] = [
            "Content-Type": mimeType,
            "Content-Length": "\(data.count)",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-cache"
        ]
        if let response = HTTPURLResponse(url: url, statusCode: statusCode, httpVersion: "HTTP/1.1", headerFields: headers) {
            task.didReceive(response)
            task.didReceive(data)
            task.didFinish()
        } else {
            task.didFailWithError(NSError(domain: "LocalSchemeHandler", code: 500))
        }
    }

    private func mimeType(for ext: String) -> String {
        switch ext {
        case "html", "htm": return "text/html; charset=utf-8"
        case "js", "mjs": return "application/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "json": return "application/json; charset=utf-8"
        case "svg": return "image/svg+xml"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "webp": return "image/webp"
        case "ico": return "image/x-icon"
        case "woff": return "font/woff"
        case "woff2": return "font/woff2"
        case "ttf": return "font/ttf"
        case "wasm": return "application/wasm"
        case "txt": return "text/plain; charset=utf-8"
        default: return "application/octet-stream"
        }
    }
}
