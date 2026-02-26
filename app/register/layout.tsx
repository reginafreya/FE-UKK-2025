import React from "react";

export const metadada = {
    title: 'Register | Kostera',
    description: 'UKK 2025 SMK Telkom Malang',
}

type PropsLayout = {
    children: React.ReactNode
}

const  RootLayout = ({ children }: PropsLayout) => {
    return (
        <div>{children}</div>
    )
}

export default RootLayout