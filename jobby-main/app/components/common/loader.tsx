import React from 'react'
import './loader.css';

const Loader = () => {
    return (
        <div className="loader-container" data-testid="loader">
            <div role="status" aria-live="polite" className="flex items-end gap-3" aria-label="Loading">
                {/* Ball 1 */}
                <span className="inline-block w-4 h-4 rounded-full bg-indigo-600 animate-jump" style={{ animationDelay: '0s' }} />
                {/* Ball 2 */}
                <span className="inline-block w-4 h-4 rounded-full bg-indigo-600 animate-jump" style={{ animationDelay: '0.12s' }} />
                {/* Ball 3 */}
                <span className="inline-block w-4 h-4 rounded-full bg-indigo-600 animate-jump" style={{ animationDelay: '0.24s' }} />
                {/* screen-reader text */}
                <span className="sr-only">Loading…</span>
            </div>
        </div>

    )
}

export default Loader