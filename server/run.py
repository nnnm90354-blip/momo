import http.server
import os

# التأكد من المجلد الصحيح
current_dir = os.path.dirname(os.path.abspath(__file__))
public_dir = os.path.join(current_dir, 'public')
os.chdir(public_dir)

# طباعة معلومات التشغيل
print("\n=== معلومات التشغيل ===")
print(f"المجلد الحالي: {os.getcwd()}")
print("الملفات الموجودة:")
for file in os.listdir():
    print(f"- {file}")

# بدء تشغيل الخادم
print("\n=== تشغيل الخادم ===")
print("🌐 افتح هذا الرابط في المتصفح:")
print("http://localhost:3000")
print("(Ctrl+C) للإيقاف")
print("=" * 30)

# تشغيل الخادم
server = http.server.HTTPServer(
    ("localhost", 3000),
    http.server.SimpleHTTPRequestHandler
)
server.serve_forever()