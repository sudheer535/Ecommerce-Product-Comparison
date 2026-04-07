"use client";
import { useState } from "react";

export default function Home() {
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<any>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:4001/api/v1/products/search?q=${encodeURIComponent(query)}`);
            const data = await res.json();
            if (data.success) {
                setResults(data.data.results);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30 line-height-relaxed">
            {/* Header/Hero Section */}
            <div className="relative overflow-hidden bg-slate-900 border-b border-slate-800">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
                <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mb-6 drop-shadow-sm">
                        Find the Best Price, <br className="hidden md:block" /> Every Time.
                    </h1>
                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Compare millions of products from top retailers instantly. 
                        We aggregate, you save.
                    </p>

                    <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
                        <div className="relative flex items-center bg-slate-900 ring-1 ring-slate-800 rounded-2xl overflow-hidden p-2 transition-all group-hover:ring-slate-700">
                            <div className="p-3 text-slate-400">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                            </div>
                            <input
                                type="text"
                                className="w-full bg-transparent text-lg text-white placeholder-slate-500 focus:outline-none px-2 h-12"
                                placeholder="Search 'iPhone 16 Pro'..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-medium transition-all focus:ring-2 focus:ring-indigo-400 disabled:opacity-50 h-12 box-border flex items-center"
                            >
                                {loading ? "Searching..." : "Compare"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Results Section */}
            <div className="max-w-7xl mx-auto px-6 py-16 text-slate-200">
                {!results && !loading && (
                    <div className="text-center text-slate-500 py-20 flex flex-col items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4 opacity-50"><path d="m21 21-4.3-4.3"/><circle cx="11" cy="11" r="8"/></svg>
                        <p className="text-xl">Waiting for your search...</p>
                    </div>
                )}
                
                {loading && (
                    <div className="grid gap-6">
                        {[1, 2].map((i) => (
                            <div key={i} className="animate-pulse bg-slate-900 border border-slate-800 rounded-2xl p-6 h-48"></div>
                        ))}
                    </div>
                )}

                {results && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {results.map((product: any) => {
                            const bestDealStore = product.platforms.find((p: any) => p.price === product.best_price) || product.platforms[0];
                            return (
                            <div key={product.id} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-8 shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                                
                                <div className="flex-1 md:border-r border-slate-800 pr-0 md:pr-8">
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase border border-emerald-500/20">
                                            {product.availability}
                                        </span>
                                    </div>
                                    <h2 className="text-3xl font-bold text-white mb-2">{product.name}</h2>
                                    <p className="text-slate-400 text-sm mb-6">Compare prices across multiple trusted platforms</p>
                                    
                                    <div className="bg-slate-950 rounded-xl p-6 border border-slate-800 shadow-inner">
                                        <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Lowest Price Found</p>
                                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                                            <div>
                                                <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-green-400 to-emerald-600">
                                                    ₹{product.best_price.toLocaleString('en-IN')}
                                                </p>
                                                <p className="text-xs text-slate-500 mt-2">Available at <strong className="text-slate-300">{bestDealStore.name}</strong></p>
                                            </div>
                                            <a 
                                                href={bestDealStore.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-xl font-bold shadow-lg shadow-emerald-600/20 hover:shadow-emerald-500/40 transition-all flex items-center justify-center gap-2 group w-full sm:w-auto"
                                            >
                                                Buy Now <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex-1 flex flex-col justify-center">
                                    <h3 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                                        Platform Breakdown
                                    </h3>
                                    <div className="space-y-3">
                                        {product.platforms.sort((a: any, b: any) => a.price - b.price).map((platform: any, idx: number) => (
                                            <a 
                                                key={idx} 
                                                href={platform.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`group flex items-center justify-between p-4 rounded-2xl border transition-all ${idx === 0 ? 'bg-indigo-500/10 border-indigo-500/30 hover:bg-indigo-500/20 hover:border-indigo-500/50' : 'bg-slate-950 border-slate-800 hover:border-slate-600'}`}
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${idx === 0 ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'bg-slate-800 text-slate-300'}`}>
                                                        {platform.name[0]}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-slate-200 group-hover:text-white transition-colors">{platform.name}</p>
                                                        <div className="flex items-center gap-1 text-xs text-slate-500">
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="text-amber-500"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                                                            {platform.rating}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className={`font-bold text-xl ${idx === 0 ? 'text-indigo-400' : 'text-slate-300'}`}>₹{platform.price.toLocaleString('en-IN')}</p>
                                                    <p className="text-xs text-slate-500 flex items-center justify-end gap-1 group-hover:text-slate-400 mt-1">
                                                        Visit Store <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                                                    </p>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
