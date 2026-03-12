import React, { useRef, useEffect, useState } from 'react';
import ForceGraph2D, { type ForceGraphMethods } from 'react-force-graph-2d';
import { motion } from 'framer-motion';

interface Node {
    id: string;
    name: string;
    val: number; // size based on trust score
    group: number; // 1: self, 2: direct, 3: extended
    img?: string; // profile picture
    authenticityTier?: 'BRONZE' | 'SILVER' | 'GOLD' | 'DIAMOND';
}

interface Link {
    source: string;
    target: string;
    value: number; // thickness/strength based on stake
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
    const fgRef = useRef<ForceGraphMethods | undefined>(undefined);
    const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Responsive resizing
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

    useEffect(() => {
        // Initial zoom to fit
        if (fgRef.current) {
            fgRef.current.d3Force('charge')?.strength(-100);
            fgRef.current.d3Force('link')?.distance(50);
            fgRef.current.zoomToFit(400, 20);
        }
    }, [data]);

    const getNodeColor = (node: Node) => {
        switch (node.authenticityTier) {
            case 'DIAMOND': return '#B9F2FF';
            case 'GOLD': return '#FFD700';
            case 'SILVER': return '#C0C0C0';
            default: return '#CD7F32';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full h-full min-h-[500px] border border-gray-200 rounded-xl overflow-hidden shadow-inner bg-slate-50 relative"
            ref={containerRef}
        >
            <div className="absolute top-4 left-4 z-10 bg-white/80 p-2 rounded-lg backdrop-blur-sm">
                <h3 className="text-sm font-semibold text-gray-700">Trust Network</h3>
                <p className="text-xs text-gray-500">
                    Nodes sized by TrustRank • Links weighted by Stake
                </p>
            </div>

            <ForceGraph2D
                ref={fgRef}
                width={dimensions.width}
                height={dimensions.height}
                graphData={data}
                nodeLabel="name"
                nodeVal="val"
                nodeColor={(node: any) => getNodeColor(node as Node)}
                linkColor={() => '#cbd5e1'}
                linkWidth={link => (link as Link).value * 2}
                linkDirectionalParticles={1}
                // linkDirectionalParticleSpeed={d => d.value * 0.001}
                onNodeClick={(node) => onNodeClick && onNodeClick(node as Node)}
                nodeCanvasObject={(node: any, ctx, globalScale) => {
                    const label = (node as Node).name;
                    const fontSize = 12 / globalScale;
                    ctx.font = `${fontSize}px Sans-Serif`;
                    const textWidth = ctx.measureText(label).width;
                    const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.2);

                    // Draw Node Circle
                    ctx.beginPath();
                    ctx.arc(node.x, node.y, 5, 0, 2 * Math.PI, false);
                    ctx.fillStyle = getNodeColor(node as Node);
                    ctx.fill();

                    // Draw Label
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                    if (node.y && node.x) {
                        ctx.fillRect(node.x - bckgDimensions[0] / 2, node.y - bckgDimensions[1] / 2 - 10, bckgDimensions[0], bckgDimensions[1]);
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        ctx.fillStyle = '#333';
                        ctx.fillText(label, node.x, node.y - 10);
                    }

                    node.__bckgDimensions = bckgDimensions; // to re-use in nodePointerAreaPaint
                }}
            />
        </motion.div>
    );
};
