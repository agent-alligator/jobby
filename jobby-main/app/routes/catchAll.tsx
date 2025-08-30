

const CatchAll = () => {
    return (
        <div className="flex w-full h-screen items-center justify-center">
            <div className='flex flex-col items-center max-w-5xl gap-6 mt-12'>
                <img className='w-4/5 h-auto aspect-sqaure' src="/jobby-app-not-found-img.png" />
                <h3 className="capitalize text-3xl font-bold">Page Not Found</h3>
                <p className='text-lg'>We are sorry, the page you requested could not be found</p>
            </div>
        </div>
    )
}

export default CatchAll