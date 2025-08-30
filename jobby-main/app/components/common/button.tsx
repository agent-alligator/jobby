import React from 'react'

function Button({ onClick, children, className = "" }: { onClick: () => void, children?: React.ReactNode, className?: string }) {
    return (
        <button className={`bg-primary hover:bg-primary/80 text-white font-bold py-2 px-4 cursor-pointer rounded ${className}`} onClick={onClick}>
            {children}
        </button>
    )
}

export default Button