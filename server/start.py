from http.server import HTTPServer, SimpleHTTPRequestHandler
import os
import sys
import webbrowser
from threading import Timer

def open_browser():
    """فتح المتصفح تلقائياً بعد بدء الخادم"""
    webbrowser.open('http://127.0.0.1:9000/index.html')

def start_server():
    # الانتقال إلى مجلد public
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'public'))
    
    # طباعة معلومات التشغيل
    print(f"\n📂 المجلد الحالي: {os.getcwd()}")
    print("\n📄 الملفات المتوفرة:")
    for file in os.listdir():
        print(f"  - {file}")
    
    # إعدادات الخادم
    handler = SimpleHTTPRequestHandler
    handler.extensions_map.update({
        '.js': 'application/javascript',
        '.css': 'text/css',
    })
    
    # تشغيل الخادم على منفذ 9000
    server = HTTPServer(('127.0.0.1', 9000), handler)
    print("\n=== تم تشغيل الخادم ===")
    print("✨ سيتم فتح المتصفح تلقائياً...")
    print("🔗 أو يمكنك فتح أحد هذه الروابط يدوياً:")
    print("http://127.0.0.1:9000")
    print("http://127.0.0.1:9000/index.html")
    print("\nاضغط Ctrl+C للإيقاف")
    print("=" * 30)
    
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nتم إيقاف الخادم")
        server.server_close()

if __name__ == '__main__':
    start_server()