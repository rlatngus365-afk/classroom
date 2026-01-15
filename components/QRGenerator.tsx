
import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';

interface QRGeneratorProps {
  onHome: () => void;
}

const QRGenerator: React.FC<QRGeneratorProps> = ({ onHome }) => {
  const [url, setUrl] = useState('');
  const [qrData, setQrData] = useState('');

  useEffect(() => {
    if (url) {
      QRCode.toDataURL(url, { width: 500, margin: 2 })
        .then(data => setQrData(data))
        .catch(err => console.error(err));
    } else {
      setQrData('');
    }
  }, [url]);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-3xl shadow-2xl animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-extrabold text-indigo-600">
          <i className="fa-solid fa-qrcode mr-2"></i> QR 생성기
        </h2>
        <button onClick={onHome} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors font-semibold text-slate-600">
          <i className="fa-solid fa-house mr-2"></i>홈으로
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">연결할 URL을 입력하세요</label>
          <input 
            type="text" 
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-500 focus:outline-none transition-all text-lg"
          />
        </div>

        {qrData ? (
          <div className="flex flex-col items-center py-8 bg-slate-50 rounded-3xl">
            <img src={qrData} alt="QR Code" className="w-64 h-64 shadow-lg rounded-xl mb-6 bg-white p-2" />
            <a 
              href={qrData} 
              download="qrcode.png"
              className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200"
            >
              <i className="fa-solid fa-download mr-2"></i> 이미지 저장
            </a>
          </div>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center border-4 border-dashed border-slate-100 rounded-3xl text-slate-300">
            <i className="fa-solid fa-link text-5xl mb-4"></i>
            <p>URL을 입력하면 QR코드가 생성됩니다</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QRGenerator;
