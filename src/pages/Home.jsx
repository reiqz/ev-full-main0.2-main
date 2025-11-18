import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../components/LanguageContext';

export default function Home(){
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredStations, setFilteredStations] = useState([]);

  // Station data from Map.jsx
  const stations = [
    { id: 'central-world', name: 'Central World', lat:13.7466, lng:100.5390, type: 'AC' },
    { id: 'siam-paragon', name: 'Siam Paragon', lat:13.7460, lng:100.5345, type: 'DC' },
    { id: 'mbk-center', name: 'MBK Center', lat:13.7469, lng:100.5291, type: 'AC' },
    { id: 'emquartier', name: 'EmQuartier', lat:13.7313, lng:100.5696, type: 'DC' },
    { id: 'terminal-21', name: 'Terminal 21', lat:13.7384, lng:100.5601, type: 'AC' },
    { id: 'asiatique', name: 'Asiatique', lat:13.7204, lng:100.5134, type: 'DC' },
    { id: 'chatuchak-market', name: 'Chatuchak Weekend Market', lat:13.7991, lng:100.5492, type: 'AC' },
    { id: 'lumpini-park', name: 'Lumpini Park', lat:13.7313, lng:100.5411, type: 'DC' },
    { id: 'bangkok-hospital', name: 'Bangkok Hospital', lat:13.7229, lng:100.5289, type: 'AC' },
    { id: 'grand-palace', name: 'Grand Palace', lat:13.7500, lng:100.4917, type: 'DC' },
    { id: 'siam-square', name: 'Siam Square', lat:13.7456, lng:100.5347, type: 'AC' },
    { id: 'wat-arun', name: 'Wat Arun', lat:13.7437, lng:100.4889, type: 'DC' },
    { id: 'jim-thompson', name: 'Jim Thompson House', lat:13.7504, lng:100.5279, type: 'AC' },
    { id: 'patpong', name: 'Patpong Night Market', lat:13.7286, lng:100.5347, type: 'DC' },
    { id: 'erawan-shrine', name: 'Erawan Shrine', lat:13.7438, lng:100.5394, type: 'AC' },
    { id: 'khao-san', name: 'Khao San Road', lat:13.7589, lng:100.4972, type: 'DC' },
    { id: 'silom-complex', name: 'Silom Complex', lat:13.7229, lng:100.5172, type: 'AC' },
    { id: 'victory-monument', name: 'Victory Monument', lat:13.7627, lng:100.5371, type: 'DC' },
    { id: 'central-chidlom', name: 'Central Chidlom', lat:13.7442, lng:100.5431, type: 'AC' },
    { id: 'sukhumvit', name: 'Sukhumvit Road', lat:13.7367, lng:100.5600, type: 'DC' },
    { id: 'don-mueang', name: 'Don Mueang Airport', lat:13.9125, lng:100.6067, type: 'AC' },
    { id: 'suvarnabhumi', name: 'Suvarnabhumi Airport', lat:13.6811, lng:100.7472, type: 'DC' },
    { id: 'bangkok-university', name: 'Bangkok University', lat:13.7384, lng:100.5322, type: 'AC' }
  ];

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredStations([]);
    } else {
      const filtered = stations.filter(station =>
        station.name.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredStations(filtered);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-600 p-12 rounded-2xl mb-12 text-center text-white shadow-2xl">
        <h2 className="text-lg font-semibold mb-4 opacity-90">{t.bookEV}</h2>
        <h1 className="text-5xl font-bold mb-4">{t.evCharger}</h1>
        <p className="mb-8 text-lg opacity-90">ค้นหาสถานีชาร์จใกล้คุณและจองได้อย่างง่ายดาย</p>

        <div id="search-all" className="max-w-3xl mx-auto flex flex-col gap-4">
          <div className="flex items-center gap-4 bg-white p-4 rounded-full shadow-lg">
            <input
              value={searchQuery}
              onChange={handleSearchChange}
              aria-label="ค้นหาสถานีชาร์จ"
              placeholder={t.searchPlaceholder}
              className="flex-1 px-6 py-3 rounded-full border-0 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Link to="/map" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition duration-300 shadow-md">{t.bookButton}</Link>
          </div>
          {filteredStations.length > 0 && (
            <div className="bg-white rounded-lg shadow-lg p-4 max-h-60 overflow-y-auto">
              <h3 className="text-lg font-semibold mb-2 text-gray-800">ผลการค้นหา:</h3>
              <ul className="space-y-2">
                {filteredStations.map(station => (
                  <li key={station.id} className="flex justify-between items-center p-2 hover:bg-gray-50 rounded">
                    <div>
                      <span className="font-medium text-gray-800">{station.name}</span>
                      <span className={`ml-2 px-2 py-1 text-xs rounded-full ${station.type === 'AC' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {station.type}
                      </span>
                    </div>
                    <Link
                      to={`/booking/${station.id}`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition duration-300"
                    >
                      จอง
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Main Heading */}
      <section className="mb-12 text-center">
        <h3 className="text-3xl font-bold text-gray-800 mb-2">{t.whyBook}</h3>
        <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-8 bg-white border rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">⏰</span>
          </div>
          <h4 className="text-xl font-bold mb-3 text-gray-800">{t.advanceBooking}</h4>
          <p className="text-gray-600 leading-relaxed">{t.advanceDesc}</p>
        </div>

        <div className="p-8 bg-white border rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">📊</span>
          </div>
          <h4 className="text-xl font-bold mb-3 text-gray-800">{t.usageReport}</h4>
          <p className="text-gray-600 leading-relaxed">{t.usageDesc}</p>
        </div>

        <div className="p-8 bg-white border rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">🚗</span>
          </div>
          <h4 className="text-xl font-bold mb-3 text-gray-800">{t.allVehicles}</h4>
          <p className="text-gray-600 leading-relaxed mb-3">{t.allVehiclesDesc}</p>
          <ul className="text-gray-600 list-disc list-inside space-y-1">
            <li>CCS2</li>
            <li>CHAdeMO</li>
            <li>Type 2</li>
            <li>Tesla</li>
          </ul>
        </div>
      </section>



      <section id="contact" className="mb-16 bg-gray-50 p-8 rounded-xl">
        
      </section>
    </div>
  )
}
