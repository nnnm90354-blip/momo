import sys
import os
from http.server import HTTPServer, SimpleHTTPRequestHandler
import socket
import webbrowser
from threading import Timer

def check_port_available(port):
    """التحقق من توفر المنفذ"""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.bind(('127.0.0.1', port))
            return True
    except:
        return False

def find_available_port():
    """البحث عن منفذ متاح"""
    ports = [3000, 5000, 8000, 8080, 9000]
    for port in ports:
        if check_port_available(port):
            return port
    return None

def open_browser(port):
    """فتح المتصفح"""
    url = f'http://127.0.0.1:{port}'
    webbrowser.open(url)

def run_server():
    try:
        # التأكد من المجلد الصحيح
        script_dir = os.path.dirname(os.path.abspath(__file__))
        public_dir = os.path.join(script_dir, 'public')
        
        if not os.path.exists(public_dir):
            print(f"❌ خطأ: مجلد public غير موجود في {script_dir}")
            sys.exit(1)
        
        os.chdir(public_dir)
        
        # البحث عن منفذ متاح
        port = find_available_port()
        if not port:
            print("❌ خطأ: لا يوجد منفذ متاح")
            sys.exit(1)
        
        # إعداد معالج الطلبات
        handler = SimpleHTTPRequestHandler
        handler.extensions_map.update({
            '.js': 'application/javascript',
            '.css': 'text/css',
            '.html': 'text/html',
        })
        
        # إنشاء الخادم
        server = HTTPServer(('127.0.0.1', port), handler)
        
        # طباعة معلومات التشغيل
        print("\n=== معلومات السيرفر ===")
        print(f"📂 المجلد: {os.getcwd()}")
        print("📄 الملفات المتاحة:")
        for file in os.listdir():
            print(f"  - {file}")
        print("\n=== حالة السيرفر ===")
        print(f"✅ السيرفر يعمل على المنفذ: {port}")
        print(f"🌐 الروابط المتاحة:")
        print(f"   http://127.0.0.1:{port}")
        print(f"   http://localhost:{port}")
        print("\n⌨️ اضغط Ctrl+C لإيقاف السيرفر")
        print("=" * 40)
        
        # فتح المتصفح تلقائياً بعد ثانيتين
        Timer(2.0, open_browser, args=[port]).start()
        
        # تشغيل السيرفر
        server.serve_forever()
        
    except KeyboardInterrupt:
        print("\n👋 تم إيقاف السيرفر بنجاح")
        sys.exit(0)
    except Exception as e:
        print(f"\n❌ حدث خطأ: {str(e)}")
        sys.exit(1)

if __name__ == '__main__':
    # التأكد من نسخة Python
    if sys.version_info < (3, 7):
        print("❌ يجب استخدام Python 3.7 أو أحدث")
        sys.exit(1)
    
    print("\n🚀 جاري بدء تشغيل السيرفر...")
    run_server()