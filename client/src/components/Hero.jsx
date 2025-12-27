import React, { useState } from 'react'
import { assets, cities } from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const Hero = () => {

    const { navigate, getToken, axios, setSearchedCities } = useAppContext()
    const [destination, setDestination] = useState("")
    const onSearch = async (e) => {
        e.preventDefault()
        navigate(`/rooms?destination=${destination}`)
        // call api to save recent searched city
        await axios.post('/api/user/store-recent-search', {
            recentSearchedCity:
                destination
        }, { headers: { Authorization: `Bearer ${await getToken()}` } });

        // add destination to searchedCities max 3 recent searched cities
        setSearchedCities((prevSearchedCities) => {
            const updatedSearchedCities = [...prevSearchedCities, destination];
            if (updatedSearchedCities.length > 3) {
                updatedSearchedCities.shift();
            }
            return updatedSearchedCities;
        })
    }

    return (
        <div className='relative flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url("/src/assets/heroImage.png")] bg-no-repeat bg-cover bg-center h-screen overflow-hidden'>
            
            {/* Gradient Overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent pointer-events-none"></div>

            <div className="relative z-10 w-full max-w-4xl">
                 <div className='inline-block bg-white/20 backdrop-blur-md border border-white/30 px-5 py-2 rounded-full mt-20 text-sm md:text-base font-light tracking-wide'>
                    The Ultimate Hotel Experience
                </div>
                
                <h1 className='font-playfair text-4xl md:text-6xl md:leading-tight font-bold mt-6 drop-shadow-md'>
                    Discover Your Perfect <br className="hidden md:block"/> <span className="text-secondary text-[#C5A059]">Getaway</span> Destination
                </h1>
                
                <p className='max-w-xl mt-6 text-base md:text-lg font-light text-gray-100 drop-shadow-sm'>
                    Unparalleled luxury and comfort await at the world's most exclusive hotels and resorts. Start your journey today with us.
                </p>

                <form onSubmit={onSearch} className='bg-white/95 backdrop-blur-xl shadow-2xl rounded-2xl p-4 md:p-6 mt-10 grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4 items-end text-gray-800 transition-all hover:shadow-3xl'>

                    <div className="flex flex-col gap-1 w-full relative group">
                        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 pl-1">Destination</label>
                         <div className="relative flex items-center bg-gray-50 rounded-lg border border-transparent group-hover:border-gray-200 focus-within:ring-2 focus-within:ring-[#C5A059] transition-all">
                             <img src={assets.locationIcon} alt="" className='h-5 w-5 ml-3 opacity-40' />
                             <input 
                                onChange={e => setDestination(e.target.value)} 
                                value={destination} 
                                list='destinations' 
                                type="text" 
                                className="w-full bg-transparent px-3 py-3 text-base outline-none font-medium placeholder-gray-400" 
                                placeholder="Where to?" 
                                required 
                             />
                        </div>
                        <datalist id='destinations'>
                            {cities.map((city, index) => <option value={city} key={index} />)}
                        </datalist>
                    </div>

                    <div className="flex flex-col gap-1 w-full group">
                        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 pl-1">Check In</label>
                        <div className="flex items-center bg-gray-50 rounded-lg has-[:focus]:ring-2 has-[:focus]:ring-[#C5A059] transition-all">
                            <input type="date" className="w-full bg-transparent px-3 py-3 text-sm outline-none font-medium text-gray-700" />
                        </div>
                    </div>

                     <div className="flex flex-col gap-1 w-full group">
                        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 pl-1">Check Out</label>
                        <div className="flex items-center bg-gray-50 rounded-lg has-[:focus]:ring-2 has-[:focus]:ring-[#C5A059] transition-all">
                            <input type="date" className="w-full bg-transparent px-3 py-3 text-sm outline-none font-medium text-gray-700" />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1 w-full group">
                        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 pl-1">Guests</label>
                        <div className="flex items-center bg-gray-50 rounded-lg has-[:focus]:ring-2 has-[:focus]:ring-[#C5A059] transition-all">
                             <img src={assets.userIcon} alt="" className='h-4 w-4 ml-3 opacity-40' />
                            <input min={1} max={10} type="number" className="w-full bg-transparent px-2 py-3 text-base outline-none font-medium text-center" placeholder="1" defaultValue={1}/>
                        </div>
                    </div>

                    <button className='flex items-center justify-center bg-[#C5A059] hover:bg-[#b08d4b] text-white p-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95 h-full' aria-label="Search">
                        <img src={assets.searchIcon} alt="search" className='h-6 w-6 invert brightness-0' />
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Hero