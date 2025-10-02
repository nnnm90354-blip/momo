from http.server import HTTPServer, SimpleHTTPRequestHandler
import os

def run_simple_server():
    # التأكد من المجلد الصحيح
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'public'))
    
    # طباعة المجلد الحالي للتأكد
    current_dir = os.getcwd()
    print(f"\nالمجلد الحالي: {current_dir}")
    print(f"محتويات المجلد: {os.listdir()}")
    
    # تشغيل الخادم على المنفذ 5000
    port = 5000
    server_address = ('localhost', port)

    try:
        with HTTPServer(server_address, SimpleHTTPRequestHandler) as httpd:
            print(f"\n=== تم بدء تشغيل الخادم ===")
            print(f"🌐 افتح المتصفح على: http://localhost:{port}")
            print("⌨️  اضغط Ctrl+C للإغلاق")
            print("=" * 30)
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n👋 تم إيقاف الخادم")
    except Exception as e:
        print(f"\n❌ خطأ: {str(e)}")

if __name__ == '__main__':
    run_simple_server()