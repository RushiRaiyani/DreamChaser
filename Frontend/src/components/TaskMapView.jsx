import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Circle, Calendar, User, ChevronDown, ChevronUp, Link as LinkIcon, X, ZoomIn, ZoomOut, Maximize } from 'lucide-react';
import { useBuckets } from '../context/BucketContext';
import { useParams } from 'react-router-dom';

export const TaskMapView = ({ tasks, onToggle }) => {
  const { id: bucketId } = useParams();
  const { connectTasks, disconnectTasks } = useBuckets();
  const containerRef = useRef(null);

  const [positions, setPositions] = useState({});
  const [expandedTaskId, setExpandedTaskId] = useState(null);
  const [zoom, setZoom] = useState(1);

  const [connectingFrom, setConnectingFrom] = useState(null);
  const [mousePos, setMousePos] = useState(null);

  useEffect(() => {
    if (Object.keys(positions).length === 0 && tasks.length > 0) {
      const newPositions = {};
      tasks.forEach((task, index) => {
        newPositions[task.id] = {
          x: 20 + (index % 3) * 30,
          y: 20 + Math.floor(index / 3) * 30,
        };
      });
      setPositions(newPositions);
    }
  }, [tasks, positions]);

  const handleDrag = useCallback((id, info) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();

    const x = ((info.point.x - rect.left) / rect.width) * 100;
    const y = ((info.point.y - rect.top) / rect.height) * 100;

    setPositions(prev => ({
      ...prev,
      [id]: { x, y }
    }));
  }, []);

  const handleMouseMove = (e) => {
    if (connectingFrom && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    }
  };

  const startConnecting = (e, taskId) => {
    e.stopPropagation();
    e.preventDefault();
    setConnectingFrom(taskId);

    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    }
  };

  const finishConnecting = (targetId) => {
    if (connectingFrom && connectingFrom !== targetId && bucketId) {
      connectTasks(bucketId, connectingFrom, targetId);
    }
    setConnectingFrom(null);
    setMousePos(null);
  };

  const handleDisconnect = (e, fromId, toId) => {
    e.stopPropagation();
    if (bucketId) {
      disconnectTasks(bucketId, fromId, toId);
    }
  };

  const uniqueConnections = useMemo(() => {
    const connections = [];
    const seen = new Set();

    tasks.forEach(task => {
      task.relatedTaskIds?.forEach(targetId => {
        const pair = [task.id, targetId].sort().join('-');
        if (!seen.has(pair)) {
          connections.push({ from: task.id, to: targetId });
          seen.add(pair);
        }
      });
    });

    return connections;
  }, [tasks]);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 2));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));
  const handleResetZoom = () => setZoom(1);

  return (
    <div className="relative">
      <div className="absolute top-4 right-4 z-[60] flex flex-col gap-2">
        <button onClick={handleZoomIn} className="p-2 rounded-lg bg-card border border-border text-gray-400 hover:text-white hover:bg-white/5 transition-all">
          <ZoomIn size={20} />
        </button>
        <button onClick={handleZoomOut} className="p-2 rounded-lg bg-card border border-border text-gray-400 hover:text-white hover:bg-white/5 transition-all">
          <ZoomOut size={20} />
        </button>
        <button onClick={handleResetZoom} className="p-2 rounded-lg bg-card border border-border text-gray-400 hover:text-white hover:bg-white/5 transition-all">
          <Maximize size={20} />
        </button>
      </div>

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseUp={() => { setConnectingFrom(null); setMousePos(null); }}
        className="softboard-container p-8 relative overflow-hidden select-none"
      >
        <motion.div
          animate={{ scale: zoom }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="absolute inset-0 origin-center"
        >
          <svg className="absolute inset-0 h-full w-full pointer-events-none overflow-visible">
            {uniqueConnections.map(({ from, to }) => {
              const startPos = positions[from];
              const endPos = positions[to];
              if (!startPos || !endPos) return null;

              const midX = (startPos.x + endPos.x) / 2;
              const midY = (startPos.y + endPos.y) / 2;

              return (
                <React.Fragment key={`conn-${from}-${to}`}>
                  <line
                    x1={`${startPos.x}%`}
                    y1={`${startPos.y}%`}
                    x2={`${endPos.x}%`}
                    y2={`${endPos.y}%`}
                    stroke="#444"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <foreignObject
                    x={`${midX}%`}
                    y={`${midY}%`}
                    width="24"
                    height="24"
                    className="overflow-visible pointer-events-auto"
                    style={{ transform: 'translate(-12px, -12px)' }}
                  >
                    <button
                      onClick={(e) => handleDisconnect(e, from, to)}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-card border border-border text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-lg"
                    >
                      <X size={14} />
                    </button>
                  </foreignObject>
                </React.Fragment>
              );
            })}

            {connectingFrom && mousePos && positions[connectingFrom] && (
              <line
                x1={`${positions[connectingFrom].x}%`}
                y1={`${positions[connectingFrom].y}%`}
                x2={`${mousePos.x}%`}
                y2={`${mousePos.y}%`}
                stroke="var(--color-teal-500)"
                strokeWidth="2"
                strokeDasharray="4 4"
                className="opacity-50"
              />
            )}
          </svg>

          {tasks.map(task => {
            const pos = positions[task.id];
            if (!pos) return null;

            const isExpanded = expandedTaskId === task.id;

            return (
              <motion.div
                key={task.id}
                drag
                dragMomentum={false}
                onDrag={(e, info) => handleDrag(task.id, info)}
                onMouseUp={() => finishConnecting(task.id)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  zIndex: isExpanded ? 50 : 10
                }}
                style={{ position: 'absolute', transform: 'translate(-50%, -50%)' }}
                className={`w-64 cursor-grab active:cursor-grabbing rounded-xl border p-4 shadow-xl transition-colors ${
                  task.isCompleted
                    ? 'border-teal-500/30 bg-teal-500/10'
                    : 'border-border bg-card'
                } ${connectingFrom && connectingFrom !== task.id ? 'ring-2 ring-teal-500/50' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggle(task.id);
                    }}
                    className={`mt-0.5 flex-shrink-0 ${
                      task.isCompleted ? 'text-teal-500' : 'text-gray-500 hover:text-white'
                    }`}
                  >
                    {task.isCompleted ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                  </button>

                  <div className="flex-1 min-w-0">
                    <div
                      className="flex items-center justify-between gap-2 cursor-pointer"
                      onClick={() => setExpandedTaskId(isExpanded ? null : task.id)}
                    >
                      <h4 className={`text-sm font-bold truncate ${
                        task.isCompleted ? 'text-gray-500 line-through' : 'text-white'
                      }`}>
                        {task.title}
                      </h4>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 text-xs text-gray-400">
                            {task.description}
                          </p>

                          <div className="mt-4 space-y-2 border-t border-border pt-3">
                            {task.deadline && (
                              <div className="flex items-center gap-2 text-[10px] text-gray-500">
                                <Calendar size={12} />
                                <span>Due: {task.deadline}</span>
                              </div>
                            )}
                            <div className="flex items-center gap-2 text-[10px] text-gray-500">
                              <User size={12} />
                              <span>By: {task.createdBy}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <button
                  onMouseDown={(e) => startConnecting(e, task.id)}
                  className="absolute -top-1.5 -left-1.5 h-4 w-4 rounded-full bg-red-500 shadow-sm border-2 border-white/20 flex items-center justify-center hover:scale-125 transition-transform cursor-crosshair z-20"
                >
                  <div className="h-1 w-1 rounded-full bg-white/50" />
                </button>

                <div className="absolute -top-1.5 -right-1.5 flex gap-1">
                  <div className="h-4 w-4 rounded-full bg-white/5 border border-border flex items-center justify-center">
                    <LinkIcon size={8} className="text-gray-500" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};
