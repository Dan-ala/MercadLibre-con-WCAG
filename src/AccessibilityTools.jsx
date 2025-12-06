import React, { useState, useEffect } from 'react';
import './AccessibilityTools.css'; 

function AccessibilityTools() {
    const [highContrast, setHighContrast] = useState(false);
    const [fontSizeScale, setFontSizeScale] = useState(1);

    useEffect(() => {
        const body = document.body;
        
        if (highContrast) {
            body.classList.add('high-contrast');
        } else {
            body.classList.remove('high-contrast');
        }
        
        body.style.fontSize = `${fontSizeScale}em`;

    }, [highContrast, fontSizeScale]);
    
    const toggleContrast = () => {
        setHighContrast(prev => !prev);
    };

    const increaseFont = () => {
        setFontSizeScale(prev => Math.min(prev + 0.1, 1.4));
    };

    const decreaseFont = () => {
        setFontSizeScale(prev => Math.max(prev - 0.1, 1));
    };


    return (
        <div className="accessibility-bar vertical-centered" role="toolbar" aria-label="Herramientas de Accesibilidad">
            
            <button 
                onClick={toggleContrast}
                aria-pressed={highContrast} 
                title="Alternar Modo de Alto Contraste" 
                className={highContrast ? 'active-tool' : ''}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 15A7 7 0 1 1 8 1v14zm0-1A6 6 0 1 0 8 2v12zM8 0a8 8 0 0 0 0 16z"/>
                    <path d="M8 0v16A8 8 0 0 0 8 0z"/>
                </svg>
            </button>
            
            <button 
                onClick={increaseFont} 
                disabled={fontSizeScale >= 2}
                title="Aumentar el Tamaño del Texto"
            >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-type" viewBox="0 0 16 16">
            <path d="m2.244 13.081.943-2.803H6.66l.944 2.803H8.86L5.54 3.75H4.322L1 13.081zm2.7-7.923L6.34 9.314H3.51l1.4-4.156zm9.146 7.027h.035v.896h1.128V8.125c0-1.51-1.114-2.345-2.646-2.345-1.736 0-2.59.916-2.666 2.174h1.108c.068-.718.595-1.19 1.517-1.19.971 0 1.518.52 1.518 1.464v.731H12.19c-1.647.007-2.522.8-2.522 2.058 0 1.319.957 2.18 2.345 2.18 1.06 0 1.716-.43 2.078-1.011zm-1.763.035c-.752 0-1.456-.397-1.456-1.244 0-.65.424-1.115 1.408-1.115h1.805v.834c0 .896-.752 1.525-1.757 1.525"/>
            </svg>
            </button>
            
            <button 
                onClick={decreaseFont} 
                disabled={fontSizeScale <= 1}
                title="Disminuir el Tamaño del Texto"
            >

            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-type" viewBox="0 0 16 16">
            <path d="m2.244 13.081.943-2.803H6.66l.944 2.803H8.86L5.54 3.75H4.322L1 13.081zm2.7-7.923L6.34 9.314H3.51l1.4-4.156zm9.146 7.027h.035v.896h1.128V8.125c0-1.51-1.114-2.345-2.646-2.345-1.736 0-2.59.916-2.666 2.174h1.108c.068-.718.595-1.19 1.517-1.19.971 0 1.518.52 1.518 1.464v.731H12.19c-1.647.007-2.522.8-2.522 2.058 0 1.319.957 2.18 2.345 2.18 1.06 0 1.716-.43 2.078-1.011zm-1.763.035c-.752 0-1.456-.397-1.456-1.244 0-.65.424-1.115 1.408-1.115h1.805v.834c0 .896-.752 1.525-1.757 1.525"/>
            </svg>
            </button>
        </div>
    );
}

export default AccessibilityTools;