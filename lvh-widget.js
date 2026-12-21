/**
 * LVH AI Embed Widget SDK (MIT License — <4KB zero-dependency)
 * Drop a single <script> tag onto any website to launch a 24/7 AI Sales & Support Chatbot.
 * Create your hosted bot in 60 seconds: https://lvh.institute/tools
 */
(function () {
  window.LVHChatWidget = function (cfg) {
    var apiBase = (cfg && cfg.apiBase) || "https://lvh.institute";
    var botKey = (cfg && cfg.botKey) || "";
    var title = (cfg && cfg.title) || "AI Assistant 24/7";
    var color = (cfg && cfg.color) || "#06b6d4";
    if (!botKey) return;
    var root = document.createElement("div");
    root.style.cssText = "position:fixed;bottom:20px;right:20px;z-index:999999;font-family:system-ui,sans-serif;";
    var btn = document.createElement("button");
    btn.textContent = "💬 " + title;
    btn.style.cssText = "background:" + color + ";color:#04111f;font-weight:800;border:none;border-radius:999px;padding:12px 18px;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.35);";
    root.appendChild(btn);
    document.body.appendChild(root);
    btn.onclick = function () { window.open(apiBase + "/tools?bot=" + encodeURIComponent(botKey), "_blank"); };
  };
})();