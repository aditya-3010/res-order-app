import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Printer } from 'lucide-react';

export default function AdminQR() {
  const [tableCount, setTableCount] = useState(10);

  const handlePrint = () => {
    window.print();
  };

  const currentOrigin = window.location.origin;

  return (
    <div className="min-h-screen bg-slate-50 p-8 print:p-0 print:bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8 print:hidden">
          <h1 className="text-3xl font-bold text-slate-900">QR Code Generator</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="tables" className="text-sm font-medium text-slate-700">Tables:</label>
              <input
                id="tables"
                type="number"
                min="1"
                max="50"
                value={tableCount}
                onChange={(e) => setTableCount(Number(e.target.value))}
                className="border border-slate-300 rounded-md px-3 py-2 w-20"
              />
            </div>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print All QR Cards
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print:grid-cols-2 print:gap-4 print:w-full">
          {Array.from({ length: tableCount }).map((_, i) => {
            const tableNumber = i + 1;
            const url = `${currentOrigin}/order?table=${tableNumber}`;
            return (
              <div key={tableNumber} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center print:shadow-none print:border-slate-300 print:break-inside-avoid">
                <h2 className="text-2xl font-bold text-emerald-600 mb-1">Cafe Vibe</h2>
                <p className="text-slate-500 mb-6 font-medium">Scan to Order</p>
                
                <div className="bg-white p-4 rounded-xl shadow-inner border border-slate-100 mb-6">
                  <QRCodeSVG value={url} size={160} level="H" />
                </div>
                
                <div className="bg-slate-900 text-white px-6 py-2 rounded-full font-semibold text-lg w-full">
                  Table #{tableNumber}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
