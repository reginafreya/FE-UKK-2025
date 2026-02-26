"use client"
import { useState, useEffect } from "react"
import "./index.css"
import Image from "next/image"
import { ButtonPrimary } from "@/components/buttonComponent"

const ImagePreview = ({ url }: { url: string }) => {
    const [isShow, setIsShow] = useState<boolean>(false)
    useEffect(() => {
        setIsShow(false)
    }, [])
    return (
        <>
            <ButtonPrimary type="button"
                onClick={() => setIsShow(true)}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
            </ButtonPrimary>
            <div className={`container-sm preview-component ${isShow == true ? 'show' : 'hide'}`}>

                <div className="my-5 flex justify-center items-center">
                    <Image width={10} height={10} src={url} alt="preview" crossOrigin="anonymous"
                            className="img-fluid" style={{height:`600px`, width: `auto`}} unoptimized />
                </div>


                <button type="button" onClick={() => setIsShow(false)}
                    className="btn btn-sm m-2 button-close">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                </button>
            </div>
        </>
    )
}

export default ImagePreview