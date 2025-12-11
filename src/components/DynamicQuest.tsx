// Dynamic Quest Component - LLM-Powered Interactive Story
// This component replaces the static quest phases with real-time generated narratives

import { useState, useEffect, useCallback } from 'react';
import { Heart, Timer, Activity, Volume2, Sword, Shield, Menu, MapPin, Mountain, Zap } from 'lucide-react';
import { GPXTrack, StoryWaypoint } from '../types/gpx';
import { StoryContext, StorySegment, RunnerMetrics, IntensityLevel } from '../types/story';
import { parseGPX, generateStoryWaypoints, getCurrentSegment, getPointAtDistance } from '../services/gpxParser';
import { applyQuickTerrainEstimation, getTerrainContext, getTerrainDescription } from '../services/terrainDetector';
import { createInitialContext, updateContext, addNarrativeToHistory } from '../services/storyContextManager';
import { generateStorySegment, isLLMAvailable } from '../services/storyGenerator';

// Import the GPX track data
import gpxData from '../data/gpxTrack.gpx?raw';

interface DynamicQuestProps {
    archetypeId: string;
    archetypeName: string;
    onComplete: () => void;
    onOpenMenu: () => void;
}

export function DynamicQuest({ archetypeId, archetypeName, onComplete, onOpenMenu }: DynamicQuestProps) {
    // Track and waypoints
    const [track, setTrack] = useState<GPXTrack | null>(null);
    const [waypoints, setWaypoints] = useState<StoryWaypoint[]>([]);

    // Story state
    const [storyContext, setStoryContext] = useState<StoryContext | null>(null);
    const [currentSegment, setCurrentSegment] = useState<StorySegment | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // Simulated runner metrics
    const [metrics, setMetrics] = useState<RunnerMetrics>({
        heartRate: 125,
        heartRateZone: 2,
        speed: 8.5,
        currentDistance: 0,
        totalDistance: 5.0,
        elapsedTime: 0,
        currentGrade: 0,
    });

    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [llmAvailable] = useState(isLLMAvailable());

    // Parse GPX track on mount
    useEffect(() => {
        try {
            const parsedTrack = parseGPX(gpxData);
            applyQuickTerrainEstimation(parsedTrack);
            setTrack(parsedTrack);

            const generatedWaypoints = generateStoryWaypoints(parsedTrack);
            setWaypoints(generatedWaypoints);

            // Initialize story context
            const initialContext = createInitialContext(
                archetypeId,
                archetypeName,
                parsedTrack.totalDistance
            );
            setStoryContext(initialContext);

            // Update metrics with actual track distance
            setMetrics(prev => ({
                ...prev,
                totalDistance: parsedTrack.totalDistance,
            }));

            console.log('Track loaded:', parsedTrack.name, parsedTrack.totalDistance.toFixed(2) + 'km');
            console.log('Segments:', parsedTrack.segments.length);
            console.log('Waypoints:', generatedWaypoints.length);

        } catch (error) {
            console.error('Failed to parse GPX:', error);
        }
    }, [archetypeId, archetypeName]);

    // Generate story for current position
    const generateCurrentStory = useCallback(async () => {
        if (!track || !storyContext || isGenerating) return;

        setIsGenerating(true);

        try {
            const segment = getCurrentSegment(track, metrics.currentDistance);
            const terrain = segment?.terrainType || 'path';
            const terrainDesc = getTerrainDescription(terrain);

            // Update context
            const updatedContext = updateContext(
                storyContext,
                metrics,
                terrain,
                terrainDesc
            );

            // Generate new narrative
            const isFirst = metrics.currentDistance < 0.1;
            const isFinal = metrics.currentDistance >= metrics.totalDistance * 0.95;

            const newSegment = await generateStorySegment(
                updatedContext,
                metrics,
                terrain,
                isFirst,
                isFinal
            );

            // Update state
            const finalContext = addNarrativeToHistory(updatedContext, newSegment.narrative);
            setStoryContext(finalContext);
            setCurrentSegment(newSegment);

        } catch (error) {
            console.error('Story generation error:', error);
        } finally {
            setIsGenerating(false);
        }
    }, [track, storyContext, metrics, isGenerating]);

    // Generate initial story
    useEffect(() => {
        if (track && storyContext && !currentSegment && !isGenerating) {
            generateCurrentStory();
        }
    }, [track, storyContext, currentSegment, isGenerating, generateCurrentStory]);

    // Main timer and simulation loop
    useEffect(() => {
        const timer = setInterval(() => {
            setElapsedSeconds(prev => {
                const next = prev + 1;

                // Simulate distance progress (complete in ~3 minutes for demo)
                const progress = next / 180;
                const newDistance = Math.min(progress * metrics.totalDistance, metrics.totalDistance);

                // Get terrain-based grade
                let grade = 0;
                if (track) {
                    const point = getPointAtDistance(track, newDistance);
                    if (point) {
                        grade = point.grade || 0;
                    }
                }

                // Simulate heart rate zones based on progress and terrain
                let zone: IntensityLevel = 2;
                if (progress < 0.1) zone = 2;
                else if (progress < 0.3) zone = Math.abs(grade) > 3 ? 3 : 2;
                else if (progress < 0.5) zone = 3;
                else if (progress < 0.7) zone = grade > 5 ? 5 : 4;
                else if (progress < 0.9) zone = 4;
                else zone = 5;

                // Simulate heart rate
                const baseHR = [105, 125, 145, 165, 180][zone - 1];
                const hrVariation = Math.sin(next * 0.1) * 5;
                const heartRate = Math.round(baseHR + hrVariation + (grade * 2));

                // Update metrics
                setMetrics(prev => ({
                    ...prev,
                    currentDistance: newDistance,
                    elapsedTime: next,
                    heartRate,
                    heartRateZone: zone,
                    currentGrade: grade,
                    speed: 8 + Math.sin(next * 0.2) * 2 - (grade * 0.3),
                }));

                // Generate new story every 15 seconds of simulated time
                if (next % 15 === 0 && next > 0) {
                    generateCurrentStory();
                }

                // Complete quest
                if (newDistance >= metrics.totalDistance) {
                    clearInterval(timer);
                    setTimeout(onComplete, 2000);
                }

                return next;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [track, metrics.totalDistance, onComplete, generateCurrentStory]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const getZoneColor = (zone: IntensityLevel) => {
        const colors = {
            1: 'from-blue-500 to-cyan-500',
            2: 'from-green-500 to-emerald-500',
            3: 'from-yellow-500 to-orange-500',
            4: 'from-orange-500 to-red-500',
            5: 'from-red-500 to-pink-500',
        };
        return colors[zone];
    };

    const getZoneBorder = (zone: IntensityLevel) => {
        const colors = {
            1: 'border-cyan-500',
            2: 'border-emerald-500',
            3: 'border-orange-500',
            4: 'border-red-500',
            5: 'border-pink-500',
        };
        return colors[zone];
    };

    if (!track || !storyContext) {
        return (
            <div className="relative w-full h-full flex items-center justify-center bg-slate-950">
                <div className="text-center">
                    <div className="animate-spin w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-slate-400">Loading quest data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative w-full h-full flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            {/* Background Effect */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1763901389245-56bfff100bd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFpbCUyMHJ1bm5pbmclMjBuaWdodHxlbnwxfHx8fDE3NjUyMDIyNzF8MA&ixlib=rb-4.1.0&q=80&w=1080)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-900/80 to-slate-950/90"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full p-6 pt-16">
                {/* Header with Menu */}
                <div className="absolute top-6 right-6 flex items-center gap-2">
                    {llmAvailable && (
                        <div className="flex items-center gap-1 px-2 py-1 bg-purple-500/20 rounded-full">
                            <Zap className="w-3 h-3 text-purple-400" />
                            <span className="text-xs text-purple-300">AI</span>
                        </div>
                    )}
                    <button
                        onClick={onOpenMenu}
                        className="p-2 text-slate-400 hover:text-white transition-colors bg-slate-900/50 backdrop-blur-sm rounded-lg"
                    >
                        <Menu className="w-6 h-6" strokeWidth={1.5} />
                    </button>
                </div>

                {/* Quest Title */}
                <div className="mb-4">
                    <p className="text-purple-400 text-sm">{archetypeName}</p>
                    <h2 className="text-xl font-bold text-white">{storyContext.questTitle}</h2>
                </div>

                {/* Heart Rate Display */}
                <div className="mb-6">
                    <div className={`relative rounded-2xl p-6 bg-gradient-to-br ${getZoneColor(metrics.heartRateZone)} shadow-2xl`}>
                        <div className="absolute inset-0 bg-black/30 rounded-2xl"></div>
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <Heart className="w-5 h-5 text-white animate-pulse" strokeWidth={2} fill="white" />
                                    <span className="text-white text-sm">Heart Rate</span>
                                </div>
                                <span className="text-white px-2 py-0.5 bg-white/20 rounded-full text-sm">
                                    Zone {metrics.heartRateZone}
                                </span>
                            </div>
                            <p className="text-5xl text-white tracking-tight">{metrics.heartRate}</p>
                            <p className="text-white/80 text-sm mt-1">beats per minute</p>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                        <div className="flex items-center gap-1 mb-1">
                            <Timer className="w-3 h-3 text-purple-400" strokeWidth={1.5} />
                            <span className="text-slate-400 text-xs">Time</span>
                        </div>
                        <p className="text-lg text-white">{formatTime(elapsedSeconds)}</p>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                        <div className="flex items-center gap-1 mb-1">
                            <Activity className="w-3 h-3 text-blue-400" strokeWidth={1.5} />
                            <span className="text-slate-400 text-xs">Distance</span>
                        </div>
                        <p className="text-lg text-white">{metrics.currentDistance.toFixed(2)} km</p>
                    </div>
                    <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                        <div className="flex items-center gap-1 mb-1">
                            <Mountain className="w-3 h-3 text-amber-400" strokeWidth={1.5} />
                            <span className="text-slate-400 text-xs">Grade</span>
                        </div>
                        <p className="text-lg text-white">{metrics.currentGrade > 0 ? '+' : ''}{metrics.currentGrade.toFixed(1)}%</p>
                    </div>
                </div>

                {/* Terrain Indicator */}
                {storyContext.currentTerrain && storyContext.currentTerrain !== 'path' && (
                    <div className="mb-4 flex items-center gap-2 px-3 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
                        <MapPin className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-300 text-sm capitalize">{storyContext.currentTerrain}</span>
                        {storyContext.terrainDescription && (
                            <span className="text-slate-400 text-sm">• {storyContext.terrainDescription}</span>
                        )}
                    </div>
                )}

                {/* Power-ups / Warnings */}
                {currentSegment?.powerUp && (
                    <div className="mb-4 bg-gradient-to-r from-amber-600/20 to-orange-600/20 border-2 border-amber-500/50 rounded-xl p-3 flex items-center gap-3">
                        <Sword className="w-5 h-5 text-amber-400 animate-pulse" strokeWidth={1.5} />
                        <p className="text-amber-300 text-sm">{currentSegment.powerUp}</p>
                    </div>
                )}

                {currentSegment?.warning && (
                    <div className="mb-4 bg-gradient-to-r from-red-600/20 to-pink-600/20 border-2 border-red-500/50 rounded-xl p-3 flex items-center gap-3 animate-pulse">
                        <Shield className="w-5 h-5 text-red-400" strokeWidth={1.5} />
                        <p className="text-red-300 text-sm">Challenging terrain ahead!</p>
                    </div>
                )}

                {/* Narrative Box */}
                <div className={`flex-1 bg-slate-900/80 backdrop-blur-sm rounded-2xl p-5 border-2 ${getZoneBorder(metrics.heartRateZone)} shadow-xl relative overflow-hidden`}>
                    <div className="absolute top-3 right-3">
                        <Volume2 className="w-5 h-5 text-purple-400 animate-pulse" strokeWidth={1.5} />
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                                <p className="text-purple-300 text-sm">The Voice Speaks:</p>
                                {isGenerating && (
                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                                )}
                            </div>
                            <p className="text-white leading-relaxed">
                                {currentSegment?.narrative || 'Preparing your adventure...'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-400 text-sm">Quest Progress</span>
                        <span className="text-slate-300 text-sm">
                            {Math.round(storyContext.questProgress)}%
                        </span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                            className={`h-full bg-gradient-to-r ${getZoneColor(metrics.heartRateZone)} transition-all duration-500`}
                            style={{ width: `${storyContext.questProgress}%` }}
                        ></div>
                    </div>
                </div>

                {/* Zone Indicator */}
                <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-400 text-sm">Intensity</span>
                        <span className="text-slate-300 text-sm capitalize">{storyContext.storyPhase.replace('_', ' ')}</span>
                    </div>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((zone) => (
                            <div
                                key={zone}
                                className={`flex-1 h-1.5 rounded-full transition-all ${zone <= metrics.heartRateZone
                                    ? `bg-gradient-to-r ${getZoneColor(zone as IntensityLevel)}`
                                    : 'bg-slate-700/50'
                                    }`}
                            ></div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
