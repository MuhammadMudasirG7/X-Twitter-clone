import React from 'react'

const Home = () => {
    return (
        <div>
            <div>
                <nav className="flex justify-around text-center bg-white shadow-md p-1 fixed  w-full">
                    <div>
                        <img src="/x-removebg-preview.png" className='h-8 w-8 mt-2' />
                    </div>

                    <div className='flex ml-10 gap-2'>
                        <div className=' px-24  hover:bg-slate-200 cursor-pointer'>
                            <h1 className='mt-2'>For you</h1>
                        </div>
                        <div className="px-24  hover:bg-slate-200 cursor-pointer">
                            <h1 className='mt-2'>Following</h1>
                        </div>
                    </div>

                    <div>
                        <div>
                            <input
                                type="text"
                                placeholder="🔎 Search..."
                                className="w-72 p-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                </nav>
            </div>
            <div className="flex gap-10 h-screen pt-10">
                <div className="w-64 fixed top-10 left-4 h-[calc(100vh-4rem)] p-4">
                    <p className='text-2xl p-2 hover:bg-slate-400 hover:scale-105 transition transform rounded-3xl w-32 mt-1 cursor-pointer'>🏠 Home</p>
                    <p className='text-xl p-2 hover:scale-105 transition transform hover:bg-slate-400 rounded-3xl w-32 mt-2 cursor-pointer'>🔎 Explore</p>
                    <p className='text-xl p-2 hover:scale-105 transition transform hover:bg-slate-400 rounded-3xl w-40 mt-2 cursor-pointer'>🔔 Notifications</p>
                    <p className='text-xl p-2 hover:scale-105 transition transform hover:bg-slate-400 rounded-3xl w-40 mt-2 cursor-pointer'>💌 Messages</p>
                    <p className='text-2xl p-2 hover:scale-105 transition transform hover:bg-slate-400 rounded-3xl w-32 mt-2 cursor-pointer'>🥉 Grok</p>
                    <p className='text-xl p-2 hover:scale-105 transition transform hover:bg-slate-400 rounded-3xl w-44 mt-2 cursor-pointer'>🤼 Communities</p>
                    <p className='text-2xl p-2 hover:scale-105 transition transform hover:bg-slate-400 rounded-3xl w-32 mt-2 cursor-pointer'>🤵 Profile</p>
                    <p className='text-2xl p-2 hover:scale-105 transition transform hover:bg-slate-400 rounded-3xl w-32 mt-2 cursor-pointer'>Ⓜ More</p>
                    <button className='text-2xl hover:scale-105 transition transform p-2 text-white bg-black rounded-3xl w-44 mt-3 bg-gradient-to-r from-slate-600 to-slate-800'>Post</button>
                    <div className="flex items-center gap-3 mt-4">
                            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex justify-center items-center text-xl font-semibold">
                                F
                            </div>
                            <div>
                                <h1 className='text-lg  font-medium '>Faheem Zahid</h1>
                                <p>@faheemzahid.com</p>
                            </div>
                            <div>...</div>
                        </div>
                </div>
                <div  className="ml-64 w-2/4 p-4 flex flex-col overflow-y-auto h-fit]">
                    <div className="w-full max-w-xl bg-white rounded-2xl shadow p-4">
                        {/* Top Input */}
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex justify-center items-center text-xl font-semibold">
                                F
                            </div>
                            <input
                                type="text"
                                placeholder="What's happening?"
                                className="w-full text-lg outline-none"
                            />
                        </div>


                        <p className="text-blue-500 text-sm ml-14 mt-1">Everyone can reply</p>


                        <div className="flex justify-end mt-2">
                            <button className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                                Post
                            </button>
                        </div>


                        
                        <div className="mt-6 border-t pt-4">
                            <div className="pb-4 border-b">
                                <div className="flex items-center gap-3">
                                    <img
                                        src="/logo512.png"
                                        alt="pfp"
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div>
                                        <p className="font-bold text-sm">SEC Network</p>
                                        <p className="text-xs text-gray-500">18h</p>
                                    </div>
                                </div>


                                <p className="mt-2 text-sm">
                                    Come for SEC Nation crew line dancing, stay for @JRodgers11 nailing it 😂
                                </p>


                                <div className="mt-3 rounded-xl overflow-hidden bg-black">
                                    <video controls className="w-full h-96" src="/m.mp4"></video>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 border-t pt-4">
                            <div className="pb-4 border-b">
                                <div className="flex items-center gap-3">
                                    <img
                                        src="/logo512.png"
                                        alt="pfp"
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div>
                                        <p className="font-bold text-sm">SEC Network</p>
                                        <p className="text-xs text-gray-500">18h</p>
                                    </div>
                                </div>


                                <p className="mt-2 text-sm">
                                    Come for SEC Nation crew line dancing, stay for @JRodgers11 nailing it 😂
                                </p>


                                <div className="mt-3 rounded-xl overflow-hidden bg-black">
                                    <video controls className="w-full h-96" src="/m.mp4"></video>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 border-t pt-4">
                            <div className="pb-4 border-b">
                                <div className="flex items-center gap-3">
                                    <img
                                        src="/logo512.png"
                                        alt="pfp"
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div>
                                        <p className="font-bold text-sm">SEC Network</p>
                                        <p className="text-xs text-gray-500">18h</p>
                                    </div>
                                </div>


                                <p className="mt-2 text-sm">
                                    Come for SEC Nation crew line dancing, stay for @JRodgers11 nailing it 😂
                                </p>


                                <div className="mt-3 rounded-xl overflow-hidden bg-black">
                                    <video controls className="w-full h-96" src="/m.mp4"></video>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 border-t pt-4">
                            <div className="pb-4 border-b">
                                <div className="flex items-center gap-3">
                                    <img
                                        src="/logo512.png"
                                        alt="pfp"
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div>
                                        <p className="font-bold text-sm">SEC Network</p>
                                        <p className="text-xs text-gray-500">18h</p>
                                    </div>
                                </div>


                                <p className="mt-2 text-sm">
                                    Come for SEC Nation crew line dancing, stay for @JRodgers11 nailing it 😂
                                </p>


                                <div className="mt-3 rounded-xl overflow-hidden bg-black">
                                    <video controls className="w-full h-96" src="/m.mp4"></video>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 border-t pt-4">
                            <div className="pb-4 border-b">
                                <div className="flex items-center gap-3">
                                    <img
                                        src="/logo512.png"
                                        alt="pfp"
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div>
                                        <p className="font-bold text-sm">SEC Network</p>
                                        <p className="text-xs text-gray-500">18h</p>
                                    </div>
                                </div>


                                <p className="mt-2 text-sm">
                                    Come for SEC Nation crew line dancing, stay for @JRodgers11 nailing it 😂
                                </p>


                                <div className="mt-3 rounded-xl overflow-hidden bg-black">
                                    <video controls className="w-full h-96" src="/m.mp4"></video>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 border-t pt-4">
                            <div className="pb-4 border-b">
                                <div className="flex items-center gap-3">
                                    <img
                                        src="/logo512.png"
                                        alt="pfp"
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div>
                                        <p className="font-bold text-sm">SEC Network</p>
                                        <p className="text-xs text-gray-500">18h</p>
                                    </div>
                                </div>


                                <p className="mt-2 text-sm">
                                    Come for SEC Nation crew line dancing, stay for @JRodgers11 nailing it 😂
                                </p>


                                <div className="mt-3 rounded-xl overflow-hidden bg-black">
                                    <video controls className="w-full h-96" src="/m.mp4"></video>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-1/3 p-4 flex flex-col overflow-y-auto max-h-fit">
                       <div className='border border-slate-200 p-6 w-fit mt-4'>
                          <h1 className='text-xl font-bold mb-2'>Subscribe to Premium</h1>
                          <h2 className=''>Subscribe to unlock new features and if <br /> eligible, receive a share of revenue.</h2>
                          <button className='px-3 mt-3 py-1 text-xlg font-bold bg-blue-700 text-white rounded-full'>Subscribe</button>
                        </div>   
                        <div className='mt-3 border-b-2 w-80'></div>
                        
                        <div className='border border-slate-200 p-6 w-fit mt-4'>
                            <h1 className='text-xl font-bold mb-4'>What's happening</h1>
                            <div className='flex gap-32'>
                                <p>Trending in Pakistan</p>
                                <p className='text-xl'>...</p>
                            </div>
                            <p className='font-bold'>Indian Air Force</p>
                            <p className='mb-5'>10.6k posts</p>
                             <div className='flex gap-32'>
                                <p>Trending in Pakistan</p>
                                <p className='text-xl'>...</p>
                            </div>
                            <p className='font-bold'>Australia</p>
                            <p className='mb-4'>18.6k posts</p>
                            <div className='flex gap-32'>
                                <p>Trending in Pakistan</p>
                                <p className='text-xl'>...</p>
                            </div>
                            <p className='font-bold'>England</p>
                            <p className='mb-4'>20.6k posts</p>
                            <div className='flex gap-32'>
                                <p>Trending in Pakistan</p>
                                <p className='text-xl'>...</p>
                            </div>
                            <p className='font-bold'>USA Countries</p>
                            <p className='mb-4'>20.6k posts</p>
                            <button className='text-blue-600'>Show more</button>
                        </div>

                    <div className='border border-slate-200 p-4 w-fit mt-4'>
                            <h1 className='text-xl font-bold mb-4'>Who to follow</h1>
                        <div className='flex gap-3 mb-3'>
                            <img src="/logo192.png" className='h-12 w-12 ' />
                            <div>
                                <h1 className='text-lg font-semibold' >Babar Azam✔</h1>
                                <p>@babarazam258</p>
                            </div>
                            <button className='px-4 mt-3 ml-6 text-xlg font-bold  bg-black text-white rounded-full'>follow</button>
                        </div>
                        <div className='flex gap-2 mb-3'>
                            <img src="/logo192.png" className='h-12 w-12 ' />
                            <div>
                                <h1 className='text-lg font-semibold' >Shaheen Afridi✔</h1>
                                <p>@shaheenafridi258</p>
                            </div>
                            <button className='px-3 mt-3 ml-4 text-xlg font-bold bg-black text-white rounded-full'>follow</button>
                        </div>
                        <div className='flex gap-3 mb-3'>
                            <img src="/logo192.png" className='h-12 w-12 ' />
                            <div>
                                <h1 className='text-lg font-semibold' >Baloch Brand✔</h1>
                                <p>@balochbrand258</p>
                            </div>
                            <button className='px-3 mt-3 ml-5 text-xlg font-bold  bg-black text-white rounded-full'>follow</button>
                        </div>
                        <button className='text-blue-600 ml-3'>Show more</button>
                </div>
                            
                       
                        
                </div>
            </div>

        </div>

    )
}

export default Home
