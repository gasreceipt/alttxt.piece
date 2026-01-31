import React, { useState, useEffect } from 'react';
import { TransformWrapper, TransformComponent, type ReactZoomPanPinchContentRef } from 'react-zoom-pan-pinch';
import { ZoomIn, ZoomOut, RotateCcw, Sun, Moon } from 'lucide-react';

interface ImageViewerProps {
    src: string;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ src }) => {
    const [loaded, setLoaded] = useState(false);
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <div className="w-full h-full relative" style={{ touchAction: 'none' }}>
            <TransformWrapper
                initialScale={1}
                minScale={0.1}
                maxScale={20}
                centerOnInit={true}
                limitToBounds={false}
                smooth={true}
            >
                {({ zoomIn, zoomOut, resetTransform }: ReactZoomPanPinchContentRef) => (
                    <>
                        {/* UI LAYER - Fixed on top of zooming area */}
                        <div className="ui-layer top-right">
                            <div className="glass-panel">
                                <button onClick={toggleTheme} className="btn-icon" aria-label="Toggle Theme">
                                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                                </button>
                            </div>
                        </div>

                        <div className="ui-layer bottom-center">
                            <div className="glass-panel">
                                <button onClick={() => zoomOut()} className="btn-icon" title="Zoom Out">
                                    <ZoomOut size={20} />
                                </button>
                                <button onClick={() => resetTransform()} className="btn-icon" title="Reset">
                                    <RotateCcw size={20} />
                                </button>
                                <button onClick={() => zoomIn()} className="btn-icon" title="Zoom In">
                                    <ZoomIn size={20} />
                                </button>
                            </div>
                        </div>

                        {/* TRANSFORM LAYER */}
                        <div className="absolute inset-0 z-0">
                            <TransformComponent
                                wrapperStyle={{ width: "100vw", height: "100dvh", position: 'absolute', inset: 0 }}
                                contentStyle={{ width: "100vw", height: "100dvh", display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                <img
                                    src={src}
                                    alt="Art"
                                    onLoad={() => setLoaded(true)}
                                    className="svg-art"
                                    style={{
                                        maxWidth: "100%",
                                        maxHeight: "100%",
                                        width: "auto",
                                        height: "auto",
                                        objectFit: "contain",
                                        display: loaded ? 'block' : 'none',
                                        pointerEvents: 'auto'
                                    }}
                                />
                            </TransformComponent>
                        </div>
                    </>
                )}
            </TransformWrapper>
        </div>
    );
};
