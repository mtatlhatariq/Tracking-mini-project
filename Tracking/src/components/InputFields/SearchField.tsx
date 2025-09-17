/* eslint-disable @typescript-eslint/no-explicit-any */
import { CloseCircleFilled } from '@ant-design/icons';
// import { Spin } from 'antd';
import { useEffect } from 'react';
import { CiSearch } from "react-icons/ci";

function SearchField({
    placeholder,
    onBlur,
    type,
    value,
    id,
    className = '',
    disabled,
    setDebouncedSearch,
    // refetch,
    searchLoading,
    // setSearchLoading,
    debouncedSearch,
    setSearch,
    setPageNumber,
    // width = '100%',
}: any) {
    const handleSearchChange = (event: any) => {
        const inputValue = event.target.value;
        setDebouncedSearch(inputValue);
        // if (setSearchLoading) setSearchLoading(true);
    };

    useEffect(() => {
        const handler = setTimeout(() => {
            if (setPageNumber) {
                setPageNumber(1);
            }
            setSearch(debouncedSearch);
            // setSearchLoading(false);
        }, 800);

        return () => {
            clearTimeout(handler);
        };
    }, [setSearch, setPageNumber, debouncedSearch]);

    return (
        <>
            <div
                className={`flex justify-between items-center rounded-[40px] relative ${className}`}
                style={{
                    border: "1px solid #D0D5DD"
                }}
            >
                <div className=" px-[5px] flex items-center relative z-0 ">
                    <div
                        className="flex items-center px-[6px] "
                    >
                        {searchLoading ? (
                            <>

                            </>
                        ) : (
                            <div className=''>
                                <CiSearch
                                    style={{
                                        color: '#667085',
                                        width: 16,
                                        height: 16
                                    }}
                                />
                            </div>
                        )}
                    </div>
                    <div className='flex gap-2'>
                        <input
                            type={type}
                            onChange={handleSearchChange}
                            placeholder={placeholder}
                            value={value}
                            onBlur={onBlur}
                            className={`h-[44px] md:w-[350px] w-[260px] outline-none `}
                            style={{
                                padding: disabled ? "0px 0px 3px 3px" : "0px 0px 3px 3px",
                                borderRadius: "40px",
                                caretColor: "#002a36",
                                fontFamily: "Segoe UI",
                                boxShadow: "none",
                                fontSize: "14px",
                                fontWeight: 400,
                                color: "#002a36",
                                border: "none"
                            }}
                            id={id}
                            disabled={disabled}
                        />
                        {!!value && (
                            <div
                                className={`flex justify-end items-center  z-10`}
                            >
                                <CloseCircleFilled
                                    className="cursor-pointer"
                                    onClick={() => {
                                        if (setPageNumber)
                                            setPageNumber(1);
                                        setDebouncedSearch('');
                                        setSearch('');
                                        // refetch();
                                    }}
                                    style={{
                                        color: '#101828',
                                        width: 12,
                                        height: 12
                                    }}
                                />
                            </div>
                        )}
                    </div>

                </div>

            </div>
        </>
    );
}
export default SearchField;