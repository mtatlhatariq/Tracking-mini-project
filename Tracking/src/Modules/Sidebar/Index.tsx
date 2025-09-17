import React, { useState, useMemo } from 'react'
import SearchField from '../../components/InputFields/SearchField'
import { GoDotFill } from "react-icons/go";
import { FaBatteryThreeQuarters } from "react-icons/fa6";
import { LuSignalHigh } from "react-icons/lu";
import { FaTemperatureEmpty } from "react-icons/fa6";
import { PiBatteryChargingDuotone } from "react-icons/pi";
import { GoLocation } from "react-icons/go";
import { TbTruckLoading } from "react-icons/tb";

const Index: React.FC<{ data: any[] }> = ({ data }) => {
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [search, setSearch] = useState('');

    const time = (backendTime: any) => {
        const date = new Date(backendTime);
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
    };

    const filteredData = useMemo(() => {
        if (!search.trim()) return data;
        return data.filter((item: any) =>
            item?.vehicleName?.toLowerCase().includes(search.toLowerCase())
        );
    }, [data, search]);

    return (
        <div className='w-[500px]'>
            {/* Search field */}
            <div className="w-full">
                <SearchField
                    id="myInputIDDispatcher"
                    placeholder="Search"
                    className="placeholder-[#667085] cursor-pointer rounded-lg bg-white"
                    value={debouncedSearch}
                    setDebouncedSearch={setDebouncedSearch}
                    debouncedSearch={debouncedSearch}
                    setSearch={setSearch}
                    search={search}
                />
            </div>
            {/* Boxes */}
            <div className='flex flex-col'>
                {filteredData.map((item: any, idx: number) => (
                    <div key={idx} className='w-full h-32 shadow px-3 py-4'>
                        <div className='w-full flex items-center justify-between '>
                            <span className='flex flex-col gap-2'>
                                <span className='bg-green-200/40 p-1 rounded-lg border border-gray-300 flex items-center gap-2 w-40 text-[14px]'>
                                    <TbTruckLoading size={20} />
                                    <span className='font-medium'>{item?.vehicleName}</span>
                                </span>
                                <span className='p-1 rounded-lg border border-gray-300 flex start w-[180px]'>
                                    <span className='pt-1'><GoLocation size={15} /></span>
                                    <span className='flex flex-col gap-1 px-1'>
                                        <span className='text-[12px]'>CA</span>
                                        <span className='-mt-2 text-[12px] text-gray-500'>
                                            {new Date(item.locationTime).toLocaleString()}
                                        </span>
                                    </span>
                                </span>
                            </span>
                            <span>
                                <span className='flex gap-2 justify-end -mt-6'>
                                    <span className='p-1 rounded-md border border-gray-300 flex items-center text-[12px] h-6'>
                                        <GoDotFill /> <span>Idle</span>
                                    </span>
                                    <span className='p-1 rounded-md border border-gray-300 text-[12px] h-6'>
                                        {time(item.locationTime)}
                                    </span>
                                </span>
                                <span className='flex gap-2 items-center justify-end pt-2'>
                                    {item?.temp > 0 && (
                                        <span className='flex gap-1 items-center'>
                                            <FaTemperatureEmpty size={15} />
                                            <span className='text-[12px]'>{item?.temp}&deg; F</span>
                                        </span>
                                    )}
                                    <LuSignalHigh />
                                    {item?.battery < 50
                                        ? <FaBatteryThreeQuarters size={20} color='gray' />
                                        : <PiBatteryChargingDuotone size={20} color='gray' />
                                    }
                                </span>
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Index
