import React, { useRef, useEffect, useState, useCallback } from 'react';
import ForceGraph2D, { type ForceGraphMethods } from 'react-force-graph-2d';
import { motion } from 'framer-motion';

interface Node {
    id: string;
    name: string;
    val: number;
    group: number;
    authenticityTier?: 'BRONZE' | 'SILVER' | 'GOLD' | 'DIAMOND';
}

interface Link {
    source: string;
    target: string;
    value: number;
    type: 'VERIFIED' | 'PENDING' | 'REJECTED';
}

interface TrustGraphProps {
    data: {
        nodes: Node[];
        links: Link[];
    };
    onNodeClick?: (node: Node) => void;
}

export const TrustGraph: React.FC<TrustGraphProps> = ({ data, onNodeClick }) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fgRef = useRef<ForceGraphMethods<any, any> | undefined>(undefined);
    const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
    const containerRef = useRef<HTMLDivElement>(null);
    const timeRef = useRef(0);

    useEffect(() => {
        const updateDimensions = () => {
            if (containerRef.current) {
                setDimensions({
                    width: containerRef.current.clientWidth,
                    height: containerRef.current.clientHeight
                });
            }
        };

        window.addEventListener('resize', updateDimensions);
        updateDimensions();
        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    // Time loop for pulsing animations inside the canvas
    useEffect(() => {
        let animationFrameId: number;
        const animate = (time: number) => {
            timeRef.current = time;
            animationFrameId = requestAnimationFrame(animate);
        };
        animationFrameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    useEffect(() => {
        if (fgRef.current) {
            fgRef.current.d3Force('charge')?.strength(-150);
            fgRef.current.d3Force('link')?.distance(60);
            fgRef.current.zoomToFit(600, 30);
        }
    }, [data]);

    const getNodeColor = useCallback((tier?: string, opacity: number = 1) => {
        switch (tier) {
            case 'DIAMOND': return `rgba(185, 242, 255, ${opacity})`;   // Cyan
            case 'GOLD': return `rgba(255, 215, 0, ${opacity})`;        // Gold
            case 'SILVER': return `rgba(160, 174, 192, ${opacity})`;    // Silver
            default: return `rgba(205, 127, 50, ${opacity})`;           // Bronze
        }
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full h-full min-h-[500px] rounded-xl overflow-hidden bg-transparent relative"
            ref={containerRef}
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05)_0%,transparent_100%)] pointer-events-none" />

            <ForceGraph2D
                ref={fgRef}
                width={dimensions.width}
                height={dimensions.height}
                graphData={data}
                nodeLabel="name"
                nodeVal="val"
                linkColor={(link) => {
                    const l = link as any;
                    if (l.source.authenticityTier === 'DIAMOND' || l.target.authenticityTier === 'DIAMOND') {
                        return 'rgba(185, 242, 255, 0.4)'; // Highlight Diamond links
                    }
                    return 'rgba(255, 255, 255, 0.1)';
                }}
                linkWidth={link => Math.max(1, (link as Link).value / 15)}
                linkDirectionalParticles={link => Math.max(1, Math.floor((link as Link).value / 10))}
                linkDirectionalParticleSpeed={d => Math.max(0.003, (d as Link).value * 0.0001)}
                linkDirectionalParticleWidth={3}
                linkDirectionalParticleColor={(link: any) =>
                    link.source.authenticityTier === 'DIAMOND' ? '#B9F2FF' : '#4ade80'
                }
                onNodeClick={(node) => onNodeClick && onNodeClick(node as Node)}
                nodeCanvasObject={(nodeItem: any, ctx, globalScale) => {
                    const node = nodeItem as Node & { x?: number; y?: number };
                    if (node.x === undefined || node.y === undefined) return;

                    const label = node.name;
                    const val = node.val || 10;
                    const baseRadius = Math.max(4, Math.sqrt(val) * 1.8);

                    // Time-based pulsing for the aura
                    const pulse = Math.sin(timeRef.current * 0.002 + node.group) * 0.5 + 0.5; // 0 to 1

                    const isDiamond = node.authenticityTier === 'DIAMOND';
                    const radius = isDiamond ? baseRadius * 1.5 : baseRadius;
                    const auraRadius = radius + (isDiamond ? 15 + pulse * 10 : 5 + pulse * 3);

                    // 1. Draw Outer Glow / Gravity Well (Aura)
                    ctx.beginPath();
                    ctx.arc(node.x, node.y, auraRadius, 0, 2 * Math.PI, false);
                    ctx.fillStyle = getNodeColor(node.authenticityTier, isDiamond ? 0.15 : 0.05);
                    ctx.fill();

                    // 2. Draw Second Inner Aura for High Tiers
                    if (node.authenticityTier === 'DIAMOND' || node.authenticityTier === 'GOLD') {
                        ctx.beginPath();
                        ctx.arc(node.x, node.y, radius + 4 + pulse * 4, 0, 2 * Math.PI, false);
                        ctx.fillStyle = getNodeColor(node.authenticityTier, 0.3);
                        ctx.fill();
                    }

                    // 3. Draw Core Node (Radial Gradient to look like a star)
                    const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius);
                    gradient.addColorStop(0, '#ffffff'); // Core is pure white hot
                    gradient.addColorStop(0.4, getNodeColor(node.authenticityTier, 1));
                    gradient.addColorStop(1, getNodeColor(node.authenticityTier, 0.8));

                    ctx.beginPath();
                    ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI, false);
                    ctx.fillStyle = gradient;
                    ctx.fill();

                    // 4. Draw Label (only if zoomed in enough or if Diamond)
                    if (globalScale > 1.5 || isDiamond) {
                        const fontSize = isDiamond ? 12 / globalScale : 10 / globalScale;
                        ctx.font = `${isDiamond ? 'bold' : 'normal'} ${fontSize}px Inter, sans-serif`;

                        const textWidth = ctx.measureText(label).width;
                        const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.4);

                        // Draw Background pill
                        ctx.fillStyle = 'rgba(2, 6, 23, 0.7)'; // dark slate background
                        // rounded rectangle 
                        const rectX = node.x - bckgDimensions[0] / 2;
                        const rectY = node.y - bckgDimensions[1] / 2 - radius - 10;
                        ctx.roundRect ? ctx.roundRect(rectX, rectY, bckgDimensions[0], bckgDimensions[1], 4) : ctx.fillRect(rectX, rectY, bckgDimensions[0], bckgDimensions[1]);
                        ctx.fill();

                        // Draw Text
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        ctx.fillStyle = isDiamond ? '#B9F2FF' : '#ffffff';
                        ctx.fillText(label, node.x, node.y - radius - 10);
                    }
                }}
            />
        </motion.div>
    );
};
