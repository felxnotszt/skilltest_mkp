import React, { useState, useCallback } from 'react';
import { Search, ChevronDown, ChevronLeft } from 'lucide-react';

const ESIMApp = () => {
    const [currentPage, setCurrentPage] = useState('list'); 
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedRegion, setSelectedRegion] = useState('Semua Region');
    const [selectedType, setSelectedType] = useState('Semua Jenis');
    const [showRegionModal, setShowRegionModal] = useState(false);
    const [showTypeModal, setShowTypeModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedData, setSelectedData] = useState('3GB');
    const [selectedDuration, setSelectedDuration] = useState('07');
    const [orderData, setOrderData] = useState({
        name: '',
        email: '',
        whatsapp: ''
    });
    const [selectedPayment, setSelectedPayment] = useState('saldo');

    const regions = ['Semua Region', 'Asia', 'Amerika', 'Oseania', 'Eropa', 'Afrika'];
    const types = ['Semua Jenis', 'Instant', 'Topupable'];

    const products = [
        {
            id: 1,
            name: 'eSIM Singapore',
            region: 'Asia',
            country: 'Singapore',
            price: 'Rp52.000',
            type: 'Topupable',
            image: 'https://images.unsplash.com/flagged/photo-1562503542-2a1e6f03b16b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2luZ2Fwb3JlfGVufDB8fDB8fHww',
            dataChoices: ['3GB', '5GB', '10GB', '15GB'],
            dataDuration: ['07', '14', '24', '30'],
            description: [
                'SIM/eSIM dengan koneksi cepat hingga 4G.',
                'SIM tersedia dalam tiga ukuran; eSIM dilengkapi dengan kode QR dan petunjuk pemasangan.',
                'Terhubung ke operator terbaik untuk cakupan dan kecepatan optimal.',
                'Masa berlaku data dimulai saat pertama kali digunakan di negara tujuan.',
                'Paket mulai dari 500MB/hari hingga 30GB/bulan, dengan durasi dari 1 hari hingga 1 bulan.'
            ]
        },
        {
            id: 2,
            name: 'eSIM Indonesia',
            region: 'Asia',
            country: 'Indonesia',
            price: 'Rp52.000',
            type: 'Topupable',
            image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGluZG9uZXNpYXxlbnwwfHwwfHx8MA%3D%3D',
            dataChoices: ['3GB', '5GB', '10GB', '15GB'],
            dataDuration: ['07', '14', '24', '30'],
            description: [
                'SIM/eSIM dengan koneksi cepat hingga 4G.',
                'SIM tersedia dalam tiga ukuran; eSIM dilengkapi dengan kode QR dan petunjuk pemasangan.',
                'Terhubung ke operator terbaik untuk cakupan dan kecepatan optimal.',
                'Masa berlaku data dimulai saat pertama kali digunakan di negara tujuan.',
                'Paket mulai dari 500MB/hari hingga 30GB/bulan, dengan durasi dari 1 hari hingga 1 bulan.'
            ]
        },
        {
            id: 3,
            name: 'eSIM USA',
            region: 'Amerika',
            country: 'Amerika',
            price: 'Rp125.000',
            type: 'Instant',
            image: 'https://images.unsplash.com/photo-1434828927397-62ea053f7a35?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGxpYmVydHklMjBzdGF0dWV8ZW58MHx8MHx8fDA%3D',
            dataChoices: ['3GB', '5GB', '10GB', '15GB'],
            dataDuration: ['07', '14', '24', '30'],
            description: [
                'SIM/eSIM dengan koneksi cepat hingga 4G.',
                'SIM tersedia dalam tiga ukuran; eSIM dilengkapi dengan kode QR dan petunjuk pemasangan.',
                'Terhubung ke operator terbaik untuk cakupan dan kecepatan optimal.',
                'Masa berlaku data dimulai saat pertama kali digunakan di negara tujuan.',
                'Paket mulai dari 500MB/hari hingga 30GB/bulan, dengan durasi dari 1 hari hingga 1 bulan.'
            ]
        },
        {
            id: 4,
            name: 'eSIM South Korea',
            region: 'Asia',
            country: 'Korea Selatan',
            price: 'Rp90.000',
            type: 'Topupable',
            image: 'https://images.unsplash.com/photo-1525762867061-21c9fb70b15a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c291dGglMjBrb3JlYXxlbnwwfHwwfHx8MA%3D%3D',
            dataChoices: ['3GB', '5GB', '10GB', '15GB'],
            dataDuration: ['07', '14', '24', '30'],
            description: [
                'SIM/eSIM dengan koneksi cepat hingga 4G.',
                'SIM tersedia dalam tiga ukuran; eSIM dilengkapi dengan kode QR dan petunjuk pemasangan.',
                'Terhubung ke operator terbaik untuk cakupan dan kecepatan optimal.',
                'Masa berlaku data dimulai saat pertama kali digunakan di negara tujuan.',
                'Paket mulai dari 500MB/hari hingga 30GB/bulan, dengan durasi dari 1 hari hingga 1 bulan.'
            ]
        },
        {
            id: 5,
            name: 'eSIM Australia',
            region: 'Oseania',
            country: 'Australia',
            price: 'Rp115.000',
            type: 'Instant',
            image: 'https://images.unsplash.com/photo-1616128618694-96e9e896ecb7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c3lkbmV5JTIwb3BlcmElMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D',
            dataChoices: ['3GB', '5GB', '10GB', '15GB'],
            dataDuration: ['07', '14', '24', '30'],
            description: [
                'SIM/eSIM dengan koneksi cepat hingga 4G.',
                'SIM tersedia dalam tiga ukuran; eSIM dilengkapi dengan kode QR dan petunjuk pemasangan.',
                'Terhubung ke operator terbaik untuk cakupan dan kecepatan optimal.',
                'Masa berlaku data dimulai saat pertama kali digunakan di negara tujuan.',
                'Paket mulai dari 500MB/hari hingga 30GB/bulan, dengan durasi dari 1 hari hingga 1 bulan.'
            ]
        },
        {
            id: 6,
            name: 'eSIM Egypt',
            region: 'Afrika',
            country: 'Egypt',
            price: 'Rp80.000',
            type: 'Instant',
            image: 'https://images.unsplash.com/photo-1606036685180-d6187349ab23?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHlyYW1pZHxlbnwwfHwwfHx8MA%3D%3D',
            dataChoices: ['3GB', '5GB', '10GB', '15GB'],
            dataDuration: ['07', '14', '24', '30'],
            description: [
                'SIM/eSIM dengan koneksi cepat hingga 4G.',
                'SIM tersedia dalam tiga ukuran; eSIM dilengkapi dengan kode QR dan petunjuk pemasangan.',
                'Terhubung ke operator terbaik untuk cakupan dan kecepatan optimal.',
                'Masa berlaku data dimulai saat pertama kali digunakan di negara tujuan.',
                'Paket mulai dari 500MB/hari hingga 30GB/bulan, dengan durasi dari 1 hari hingga 1 bulan.'
            ]
        },
        {
            id: 7,
            name: 'eSIM UK',
            region: 'Eropa',
            country: 'United Kingdom',
            price: 'Rp120.000',
            type: 'Topupable',
            image: 'https://images.unsplash.com/photo-1623607915241-a3151d59a9c8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b2xkJTIwdHJhZmZvcmR8ZW58MHx8MHx8fDA%3D',
            dataChoices: ['3GB', '5GB', '10GB', '15GB'],
            dataDuration: ['07', '14', '24', '30'],
            description: [
                'SIM/eSIM dengan koneksi cepat hingga 4G.',
                'SIM tersedia dalam tiga ukuran; eSIM dilengkapi dengan kode QR dan petunjuk pemasangan.',
                'Terhubung ke operator terbaik untuk cakupan dan kecepatan optimal.',
                'Masa berlaku data dimulai saat pertama kali digunakan di negara tujuan.',
                'Paket mulai dari 500MB/hari hingga 30GB/bulan, dengan durasi dari 1 hari hingga 1 bulan.'
            ]
        },
    ];

    const filteredProducts = products.filter(product => {
        const matchesRegion = selectedRegion === 'Semua Region' || product.region === selectedRegion;
        const matchesType = selectedType === 'Semua Jenis' || product.type === selectedType;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.country.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesRegion && matchesType && matchesSearch;
    });

    const handleProductClick = (product) => {
        setSelectedProduct(product);
        setSelectedData('3GB');
        setSelectedDuration('07');
        setCurrentPage('detail');
    };

    const handleSearchChange = useCallback((e) => {
        setSearchQuery(e.target.value);
    }, []);

    const handleOrderInputChange = useCallback((field, value) => {
        setOrderData(prev => ({
            ...prev,
            [field]: value
        }));
    }, []);

    const RegionModal = () => (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
            <div className="bg-white w-full rounded-t-3xl p-6 animate-slide-up">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold">Pilih Region</h3>
                    <button onClick={() => setShowRegionModal(false)} className="text-blue-600">
                        Reset
                    </button>
                </div>
                <div className="space-y-4">
                    {regions.map((region) => (
                        <div
                            key={region}
                            onClick={() => {
                                setSelectedRegion(region);
                                setShowRegionModal(false);
                            }}
                            className="flex justify-between items-center py-3 cursor-pointer hover:bg-gray-50 rounded-lg px-2"
                        >
                            <span className="text-gray-800">{region}</span>
                            {selectedRegion === region && (
                                <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                <button
                    onClick={() => setShowRegionModal(false)}
                    className="w-full bg-blue-600 text-white py-3 rounded-full mt-6 font-medium"
                >
                    Terapkan
                </button>
            </div>
        </div>
    );

    const TypeModal = () => (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end">
            <div className="bg-white w-full rounded-t-3xl p-6 animate-slide-up">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold">Pilih Jenis Produk</h3>
                    <button onClick={() => setShowTypeModal(false)} className="text-blue-600">
                        Reset
                    </button>
                </div>
                <div className="space-y-4">
                    {types.map((type) => (
                        <div
                            key={type}
                            onClick={() => {
                                setSelectedType(type);
                                setShowTypeModal(false);
                            }}
                            className="flex justify-between items-center py-3 cursor-pointer hover:bg-gray-50 rounded-lg px-2"
                        >
                            <span className="text-gray-800">{type}</span>
                            {selectedType === type && (
                                <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                <button
                    onClick={() => setShowTypeModal(false)}
                    className="w-full bg-blue-600 text-white py-3 rounded-full mt-6 font-medium"
                >
                    Terapkan
                </button>
            </div>
        </div>
    );

    const ProductListPage = () => (
        <div className="min-h-screen bg-linear-to-b from-blue-900 via-blue-800 to-blue-700">
            <div className="px-4 pt-4 pb-6">
                <div className="flex items-center mb-6">
                    <h1 className="text-white text-xl font-semibold">Travel eSIM</h1>
                </div>

                <div className="relative mb-4">
                    <input
                        type="text"
                        placeholder="Cari Produk yang Anda Mau"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-blue-800 bg-opacity-50 text-white placeholder-blue-200 rounded-lg py-3 px-4 pr-12"
                    />
                    <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-blue-200" size={20} />
                </div>

                <div className="flex gap-3">
                <button
                    onClick={() => setShowRegionModal(true)}
                    className="flex items-center gap-2 bg-blue-800 bg-opacity-50 text-white px-4 py-2 rounded-full border border-blue-400"
                >
                    <span className="text-sm">{selectedRegion}</span>
                    <ChevronDown size={16} />
                </button>
                <button
                    onClick={() => setShowTypeModal(true)}
                    className="flex items-center gap-2 bg-blue-800 bg-opacity-50 text-white px-4 py-2 rounded-full border border-blue-400"
                >
                    <span className="text-sm">{selectedType}</span>
                    <ChevronDown size={16} />
                </button>
                </div>
            </div>

            <div className="bg-white rounded-t-3xl p-4 min-h-screen">
                <div className="grid grid-cols-2 gap-4">
                    {filteredProducts.map((product) => (
                        <div 
                            key={product.id} 
                            className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                            onClick={() => handleProductClick(product)}
                        >
                            <div className="relative">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-40 object-cover"
                                />
                            </div>
                            <div className="p-3">
                                <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                                <p className="text-xs text-gray-500 mb-2">Region {product.region}</p>
                                <div className="flex items-center gap-1 mb-3">
                                    {product.type === 'Instant' ? (
                                        <>
                                            <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                                            </svg>
                                            <span className="text-xs text-blue-600">Instant</span>
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-xs text-blue-600">Topupable</span>
                                        </>
                                    )}
                                </div>
                                <p className="text-blue-600 font-bold text-lg">{product.price}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500">Tidak ada produk yang sesuai dengan filter</p>
                    </div>
                )}
            </div>

            {showRegionModal && <RegionModal />}
            {showTypeModal && <TypeModal />}
        </div>
    );

    const ProductDetailPage = () => (
        <div className="min-h-screen bg-gray-50">
            {/* header gambar */}
            <div className="relative">
                <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name}
                    className="w-full h-64 object-cover"
                />
                <button 
                    onClick={() => setCurrentPage('list')}
                    className="absolute top-4 left-4 bg-white bg-opacity-90 rounded-full p-2 shadow-lg"
                >
                    <ChevronLeft className="text-gray-800" size={24} />
                </button>
            </div>

            {/* konten */}
            <div className="bg-white rounded-t-3xl -mt-6 relative px-5 pt-5 pb-24">
                {/* nama produk + harga */}
                <div className="flex justify-between items-start mb-1">
                    <h1 className="text-xl font-bold text-gray-900">{selectedProduct.name}</h1>
                    <span className="text-xl font-bold text-blue-600">{selectedProduct.price}</span>
                </div>

                {/* region & type */}
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm text-gray-600">Region {selectedProduct.region}</span>
                </div>
                
                <div className="flex items-center gap-2 mb-6">
                    {selectedProduct.type === 'Instant' ? (
                        <>
                            <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                            </svg>
                            <span className="text-sm text-blue-600 font-medium">Instant</span>
                        </>
                    ) : (
                        <>
                            <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                            </svg>
                            <span className="text-sm text-blue-600 font-medium">Topupable</span>
                        </>
                    )}
                </div>

                {/* cakupan */}
                <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Cakupan negara</h3>
                    <div className="bg-gray-50 rounded-lg px-3 py-2 inline-block">
                        <span className="text-sm text-gray-700">{selectedProduct.country}</span>
                    </div>
                </div>

                {/*ukuran data */}
                <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Ukuran Data</h3>
                    <div className="flex gap-3">
                        {selectedProduct.dataChoices.map((data) => (
                            <button
                                key={data}
                                onClick={() => setSelectedData(data)}
                                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                                    selectedData === data
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                {data}
                            </button>
                        ))}
                    </div>
                </div>

                {/* durasi pemakaian */}
                <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Pilih Jumlah Hari</h3>
                    <div className="flex gap-3">
                        {selectedProduct.dataDuration.map((duration) => (
                            <button
                                key={duration}
                                onClick={() => setSelectedDuration(duration)}
                                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                                    selectedDuration === duration
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                {duration}
                            </button>
                        ))}
                    </div>
                </div>

                {/* deskripsi */}
                <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Deskripsi</h3>
                    <ul className="space-y-2">
                        {selectedProduct.description.map((desc, index) => (
                            <li key={index} className="flex items-start text-sm text-gray-700">
                                <span className="mr-2 mt-1.5 w-1 h-1 bg-gray-400 rounded-full shrink-0"></span>
                                <span>{desc}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* button pesan */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-5 py-4">
                <button 
                    onClick={() => setCurrentPage('order')}
                    className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold text-base hover:bg-blue-700 transition-colors"
                >
                    Pesan Sekarang
                </button>
            </div>
        </div>
    );

    const OrderDetailPage = () => {
        const getOrderDate = () => {
            const date = new Date();
            const day = String(date.getDate()).padStart(2, '0');
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const year = date.getFullYear();
            return `${day}-${month}-${year}`;
        };

        const isFormValid = () => {
            return orderData.name.trim() !== '' && 
                    orderData.email.trim() !== '' && 
                    orderData.whatsapp.trim() !== '';
        };

        return (
            <div className="min-h-screen bg-linear-to-b from-indigo-700 to-indigo-900">
                {/* header */}
                <div className="px-5 pt-4 pb-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                            <button 
                                onClick={() => setCurrentPage('detail')}
                                className="text-white mr-3"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <h1 className="text-white text-lg font-semibold">Detail Pemesan</h1>
                        </div>
                        <div className="flex gap-2">
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-indigo-700 font-semibold text-sm">
                                1
                            </div>
                            <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-semibold text-sm">
                                2
                            </div>
                        </div>
                    </div>
                </div>

                {/* konten */}
                <div className="bg-white rounded-t-3xl px-5 pt-6 pb-24 min-h-screen">
                    {/* ringkasan paket */}
                    <div className="mb-6">
                        <h2 className="text-base font-bold text-gray-900 mb-3">Ringkasan Paket</h2>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Paket Terpilih</span>
                                <span className="text-gray-900 font-medium">{selectedProduct.name}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Data Tersedia</span>
                                <span className="text-gray-900 font-medium">{selectedData}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Tanggal Pesanan</span>
                                <span className="text-gray-900 font-medium">{getOrderDate()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Jumlah</span>
                                <span className="text-gray-900 font-medium">1</span>
                            </div>
                        </div>
                    </div>

                    {/* data pelanggan */}
                    <div className="mb-6">
                        <h2 className="text-base font-bold text-gray-900 mb-4">Data Pelanggan</h2>
                        
                        {/* nama pelanggan */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-900 mb-2">Nama</label>
                            <input
                                type="text"
                                placeholder="Masukan Nama Pelanggan"
                                value={orderData.name}
                                onChange={(e) => handleOrderInputChange('name', e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-600"
                            />
                        </div>

                        {/* email */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-900 mb-2">Alamat Email</label>
                            <input
                                type="email"
                                placeholder="Masukan Email Pelanggan"
                                value={orderData.email}
                                onChange={(e) => handleOrderInputChange('email', e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-600"
                            />
                        </div>

                        {/* no wa */}
                        <div className="mb-2">
                            <label className="block text-sm font-medium text-gray-900 mb-2">Nomor Whatsapp</label>
                            <input
                                type="tel"
                                placeholder="Masukan Nomor HP Pelanggan"
                                value={orderData.whatsapp}
                                onChange={(e) => handleOrderInputChange('whatsapp', e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-600"
                            />
                        </div>
                        <p className="text-xs text-gray-500">*Jika terjadi kendala, kami akan menghubungi ke nomor ini</p>
                    </div>
                </div>

                {/* button lanjut */}
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-5 py-4">
                    <button 
                        onClick={() => isFormValid() && setCurrentPage('payment')}
                        disabled={!isFormValid()}
                        className={`w-full py-3 rounded-full font-semibold text-base transition-colors ${
                            isFormValid() 
                                ? 'bg-indigo-700 text-white hover:bg-indigo-800' 
                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                    >
                        Lanjutkan
                    </button>
                </div>
            </div>
        );
    };

    const InvoicePage = () => {
        const generateInvoiceNumber = () => {
            return `INV-${Math.floor(Math.random() * 1000000000000).toString().padStart(12, '0')}`;
        };

        const generateRefNumber = () => {
            return Math.floor(Math.random() * 100000000000000).toString();
        };

        const getTransactionDate = () => {
            const date = new Date();
            const day = String(date.getDate()).padStart(2, '0');
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Oct', 'Nov', 'Des'];
            const month = months[date.getMonth()];
            const year = date.getFullYear();
            return `${day} ${month} ${year}`;
        };

        const getTransactionTime = () => {
            const date = new Date();
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            const seconds = String(date.getSeconds()).padStart(2, '0');
            return `${hours}:${minutes}:${seconds} WIB`;
        };

        const basePrice = parseInt(selectedProduct.price.replace(/[^\d]/g, ''));
        const serviceFee = 500;
        const totalPrice = basePrice + serviceFee;

        const paymentMethodNames = {
            'saldo': 'Saldo',
            'bca': 'VA BCA',
            'mandiri': 'VA Mandiri',
            'bri': 'VA BRI'
        };

        const maskPhone = (phone) => {
            if (phone.length <= 4) return phone;
            return '*'.repeat(phone.length - 4) + phone.slice(-4);
        };

        const maskEmail = (email) => {
            const [username, domain] = email.split('@');
            if (!domain) return email;
            const visibleChars = Math.min(3, Math.floor(username.length / 2));
            return '*'.repeat(username.length - visibleChars) + username.slice(-visibleChars) + '@' + domain;
        };

        return (
            <div className="min-h-screen bg-linear-to-b from-indigo-700 to-indigo-900">
                {/* header */}
                <div className="px-5 pt-4 pb-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                            <button 
                                onClick={() => setCurrentPage('list')}
                                className="text-white mr-3"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <h1 className="text-white text-lg font-semibold">Invoice</h1>
                        </div>
                        <div className="flex gap-2">
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                                <svg className="w-5 h-5 text-indigo-700" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                                <svg className="w-5 h-5 text-indigo-700" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* konten */}
                <div className="bg-white rounded-t-3xl px-5 pt-8 pb-24 min-h-screen">
                    <div className="flex flex-col items-center mb-6">
                        <h2 className="text-3xl font-bold text-indigo-700 mb-2">Rp{(totalPrice * 1).toLocaleString('id-ID')}</h2>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <span>No. {generateInvoiceNumber()}</span>
                            <button className="text-indigo-600">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* status */}
                    <div className="mb-6">
                        <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2 inline-block">
                            <span className="text-green-700 font-semibold text-sm">Berhasil</span>
                        </div>
                    </div>

                    {/* detail transaksi */}
                    <div className="mb-6">
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">No. Ref</span>
                                <span className="text-gray-900 font-medium">{generateRefNumber()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Tgl Transaksi</span>
                                <span className="text-gray-900 font-medium">{getTransactionDate()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Waktu Transaksi</span>
                                <span className="text-gray-900 font-medium">{getTransactionTime()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Metode pembayaran</span>
                                <span className="text-gray-900 font-medium">{paymentMethodNames[selectedPayment]}</span>
                            </div>
                        </div>
                    </div>

                    {/*detail transaksi */}
                    <div className="mb-6 border-t border-gray-200 pt-4">
                        <h3 className="text-base font-bold text-gray-900 mb-3">Detail Transaksi</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Produk</span>
                                <span className="text-gray-900 font-medium">{selectedProduct.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Data Tersedia</span>
                                <span className="text-gray-900 font-medium">{selectedData}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Jumlah</span>
                                <span className="text-gray-900 font-medium">1</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Nama Pengguna</span>
                                <span className="text-gray-900 font-medium">{orderData.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Nomor Whatsapp</span>
                                <span className="text-gray-900 font-medium">{maskPhone(orderData.whatsapp)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Email</span>
                                <span className="text-gray-900 font-medium">{maskEmail(orderData.email)}</span>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-3">
                            Kami akan segera mengirimkan kode QR eSIM ke email Anda. Cek inbox (atau folder spam) ya!
                        </p>
                    </div>

                    {/* detail pembayaran */}
                    <div className="border-t border-gray-200 pt-4">
                        <h3 className="text-base font-bold text-gray-900 mb-3">Detail Pembayaran</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Harga</span>
                                <span className="text-gray-900">Rp{(basePrice * 1).toLocaleString('id-ID')},00</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Biaya Transaksi</span>
                                <span className="text-gray-900">Rp{(serviceFee * 1).toLocaleString('id-ID')},00</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* button fix */}
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-5 py-4">
                    <button 
                        onClick={() => {
                            setCurrentPage('list');
                            setOrderData({ name: '', email: '', whatsapp: '' });
                            setSelectedPayment('saldo');
                        }}
                        className="w-full bg-indigo-700 text-white py-3 rounded-full font-semibold text-base hover:bg-indigo-800 transition-colors"
                    >
                        Selesai
                    </button>
                </div>
            </div>
        );
    };

    const PaymentMethodPage = () => {
        const getOrderDate = () => {
            const date = new Date();
            const day = String(date.getDate()).padStart(2, '0');
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const year = date.getFullYear();
            return `${day}-${month}-${year}`;
        };

        const basePrice = parseInt(selectedProduct.price.replace(/[^\d]/g, ''));
        const serviceFee = 500;
        const totalPrice = basePrice + serviceFee;

        const paymentMethods = [
            {
                id: 'saldo',
                name: 'Saldo',
                balance: 'Rp200.000',
                icon: (
                    <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                    </div>
                )
            },
            {
                id: 'bca',
                name: 'VA BCA',
                icon: (
                    <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center">
                        <span className="text-white font-bold text-xs">BCA</span>
                    </div>
                )
            },
            {
                id: 'mandiri',
                name: 'VA Mandiri',
                icon: (
                    <div className="w-10 h-10 bg-yellow-400 rounded flex items-center justify-center">
                        <span className="text-blue-900 font-bold text-xs">MDR</span>
                    </div>
                )
            },
            {
                id: 'bri',
                name: 'VA BRI',
                icon: (
                    <div className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center">
                        <span className="text-white font-bold text-xs">BRI</span>
                    </div>
                )
            }
        ];

        return (
            <div className="min-h-screen bg-linear-to-b from-indigo-700 to-indigo-900">
                {/* header */}
                <div className="px-5 pt-4 pb-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                            <button 
                                onClick={() => setCurrentPage('order')}
                                className="text-white mr-3"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <h1 className="text-white text-lg font-semibold">Metode Pembayaran</h1>
                        </div>
                        <div className="flex gap-2">
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                                <svg className="w-5 h-5 text-indigo-700" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-indigo-700 font-semibold text-sm">
                                2
                            </div>
                        </div>
                    </div>
                </div>

                {/* konten */}
                <div className="bg-white rounded-t-3xl px-5 pt-6 pb-32 min-h-screen">
                    {/* ringkasan paket */}
                    <div className="mb-6">
                        <h2 className="text-base font-bold text-gray-900 mb-3">Ringkasan Paket</h2>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Paket Terpilih</span>
                                <span className="text-gray-900 font-medium">{selectedProduct.name}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Data Tersedia</span>
                                <span className="text-gray-900 font-medium">{selectedData}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Tanggal Pesanan</span>
                                <span className="text-gray-900 font-medium">{getOrderDate()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Jumlah</span>
                                <span className="text-gray-900 font-medium">1</span>
                            </div>
                        </div>
                    </div>

                    {/* metode bayar */}
                    <div className="mb-6">
                        <h2 className="text-base font-bold text-gray-900 mb-4">Pilih Metode Pembayaran</h2>
                        <div className="space-y-3">
                            {paymentMethods.map((method) => (
                                <div
                                    key={method.id}
                                    onClick={() => setSelectedPayment(method.id)}
                                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                        selectedPayment === method.id
                                            ? 'border-indigo-600 bg-indigo-50'
                                            : 'border-gray-200 bg-white hover:border-gray-300'
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        {method.icon}
                                        <div>
                                            <p className="font-semibold text-gray-900">{method.name}</p>
                                            {method.balance && (
                                                <p className="text-sm text-gray-600">{method.balance}</p>
                                            )}
                                        </div>
                                    </div>
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                        selectedPayment === method.id
                                            ? 'border-indigo-600 bg-indigo-600'
                                            : 'border-gray-300'
                                    }`}>
                                        {selectedPayment === method.id && (
                                            <div className="w-2 h-2 bg-white rounded-full"></div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* rincian harga */}
                    <div className="border-t border-gray-200 pt-4">
                        <div className="space-y-2 mb-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Harga</span>
                                <span className="text-gray-900">Rp{basePrice.toLocaleString('id-ID')},00</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Biaya Layanan</span>
                                <span className="text-gray-900">Rp{serviceFee.toLocaleString('id-ID')}</span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                            <span className="text-base font-bold text-gray-900">Total</span>
                            <span className="text-xl font-bold text-indigo-700">Rp{totalPrice.toLocaleString('id-ID')}</span>
                        </div>
                    </div>
                </div>

                {/* fix button */}
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-5 py-4">
                    <button 
                        onClick={() => setCurrentPage('invoice')}
                        className="w-full bg-indigo-700 text-white py-3 rounded-full font-semibold text-base hover:bg-indigo-800 transition-colors"
                    >
                        Lanjutkan
                    </button>
                </div>
            </div>
        );
    };

    return (
        <>
            {currentPage === 'list' && <ProductListPage />}
            {currentPage === 'detail' && <ProductDetailPage />}
            {currentPage === 'order' && <OrderDetailPage />}
            {currentPage === 'payment' && <PaymentMethodPage />}
            {currentPage === 'invoice' && <InvoicePage />}
        </>
    );
};

export default ESIMApp;