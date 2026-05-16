import { useRef } from 'react';
import QRCode from 'react-qr-code';
import Footer from '../components/Footer';

const TABLES = Array.from({ length: 10 }, (_, i) => i + 1);

export default function TableQRPage() {
  const cardRefs = useRef({});

  const getQRUrl = (tableNum) => {
    return `${window.location.origin}/menu?table=${tableNum}`;
  };

  const downloadQR = (tableNum) => {
    const svg = document.querySelector(`#qr-table-${tableNum}`);
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width * 2;
      canvas.height = img.height * 2;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const link = document.createElement('a');
      link.download = `savoria-table-${tableNum}-qr.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  const printAll = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 border border-primary/20">
            Admin Panel
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-3">
            Table QR Codes
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Print and place these QR codes on each table. Customers scan to view the menu instantly.
          </p>
          <button
            onClick={printAll}
            className="mt-6 px-6 py-3 rounded-xl gradient-primary text-white font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 no-print"
          >
            Print All QR Codes
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {TABLES.map((tableNum) => (
            <div
              key={tableNum}
              ref={(el) => (cardRefs.current[tableNum] = el)}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-lg transition-shadow duration-300"
            >
              {/* Table Number */}
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">{tableNum}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Table {tableNum}
              </h3>
              <p className="text-xs text-gray-400 mb-4">
                Scan to order
              </p>

              {/* QR Code */}
              <div className="bg-white p-3 rounded-xl border border-gray-100 mb-4">
                <QRCode
                  id={`qr-table-${tableNum}`}
                  value={getQRUrl(tableNum)}
                  size={140}
                  level="H"
                  bgColor="#ffffff"
                  fgColor="#1a1a2e"
                />
              </div>

              <p className="text-xs text-gray-400 mb-4 break-all">
                {getQRUrl(tableNum)}
              </p>

              {/* Download Button */}
              <button
                onClick={() => downloadQR(tableNum)}
                className="w-full py-2.5 rounded-xl bg-gray-50 text-gray-700 text-sm font-medium hover:bg-primary hover:text-white transition-all duration-200 no-print"
              >
                Download QR
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <Footer />
      </div>
    </div>
  );
}
