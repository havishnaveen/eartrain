"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RANKS = void 0;
exports.getRankForXP = getRankForXP;
exports.getNextRank = getNextRank;
exports.getRankTierOverlay = getRankTierOverlay;
var lucide_react_1 = require("lucide-react");
exports.RANKS = [
    { id: "novice", name: "Novice", minXP: 0, icon: lucide_react_1.Star, color: "text-slate-400", darkColor: "dark:text-slate-500" },
    { id: "beginner", name: "Beginner", minXP: 10, icon: lucide_react_1.Shield, color: "text-slate-500", darkColor: "dark:text-slate-400" },
    { id: "amateur", name: "Amateur", minXP: 40, icon: lucide_react_1.Target, color: "text-zinc-600", darkColor: "dark:text-zinc-300" },
    { id: "apprentice", name: "Apprentice", minXP: 75, icon: lucide_react_1.Compass, color: "text-emerald-500", darkColor: "dark:text-emerald-400" },
    { id: "learner", name: "Learner", minXP: 125, icon: lucide_react_1.Key, color: "text-emerald-600", darkColor: "dark:text-emerald-300" },
    { id: "enthusiast", name: "Enthusiast", minXP: 200, icon: lucide_react_1.Heart, color: "text-rose-500", darkColor: "dark:text-rose-400" },
    { id: "scholar", name: "Scholar", minXP: 250, icon: lucide_react_1.Eye, color: "text-blue-500", darkColor: "dark:text-blue-400" },
    { id: "adept", name: "Adept", minXP: 350, icon: lucide_react_1.Zap, color: "text-blue-600", darkColor: "dark:text-blue-300" },
    { id: "musician", name: "Musician", minXP: 500, icon: lucide_react_1.Music, color: "text-indigo-500", darkColor: "dark:text-indigo-400" },
    { id: "performer", name: "Performer", minXP: 750, icon: lucide_react_1.Feather, color: "text-violet-500", darkColor: "dark:text-violet-400" },
    { id: "specialist", name: "Specialist", minXP: 1000, icon: lucide_react_1.Hexagon, color: "text-purple-500", darkColor: "dark:text-purple-400" },
    { id: "expert", name: "Expert", minXP: 1250, icon: lucide_react_1.Award, color: "text-fuchsia-500", darkColor: "dark:text-fuchsia-400" },
    { id: "professional", name: "Professional", minXP: 1600, icon: lucide_react_1.Medal, color: "text-pink-500", darkColor: "dark:text-pink-400" },
    { id: "virtuoso", name: "Virtuoso", minXP: 2000, icon: lucide_react_1.Flame, color: "text-orange-500", darkColor: "dark:text-orange-400" },
    { id: "master", name: "Master", minXP: 2500, icon: lucide_react_1.Trophy, color: "text-amber-500", darkColor: "dark:text-yellow-400" },
    { id: "grandmaster", name: "Grandmaster", minXP: 3750, icon: lucide_react_1.Gem, color: "text-cyan-500", darkColor: "dark:text-cyan-400" },
    { id: "maestro", name: "Maestro", minXP: 5000, icon: lucide_react_1.Crown, color: "text-yellow-600", darkColor: "dark:text-yellow-300" },
    { id: "prodigy", name: "Prodigy", minXP: 7500, icon: lucide_react_1.Diamond, color: "text-sky-500", darkColor: "dark:text-sky-400" },
    { id: "legend", name: "Legend", minXP: 12500, icon: lucide_react_1.Sun, color: "text-amber-600", darkColor: "dark:text-amber-300" },
    { id: "oracle", name: "Oracle", minXP: 25000, icon: lucide_react_1.Crown, color: "text-orange-600", darkColor: "dark:text-orange-300" },
];
function getRankForXP(xp) {
    var currentRank = exports.RANKS[0];
    for (var _i = 0, RANKS_1 = exports.RANKS; _i < RANKS_1.length; _i++) {
        var rank = RANKS_1[_i];
        if (xp >= rank.minXP) {
            currentRank = rank;
        }
        else {
            break;
        }
    }
    return currentRank;
}
function getNextRank(xp) {
    for (var _i = 0, RANKS_2 = exports.RANKS; _i < RANKS_2.length; _i++) {
        var rank = RANKS_2[_i];
        if (rank.minXP > xp) {
            return rank;
        }
    }
    return null;
}
function getRankTierOverlay(rankId) {
    var tierMap = {
        "novice": 1, "beginner": 2, "amateur": 3, "apprentice": 4, "learner": 5, "enthusiast": 6,
        "scholar": 7, "adept": 8, "musician": 9, "performer": 10, "specialist": 11, "expert": 12,
        "professional": 13, "virtuoso": 14, "master": 15, "grandmaster": 16, "maestro": 17,
        "prodigy": 18, "legend": 19, "oracle": 20
    };
    var tier = tierMap[rankId] || 1;
    switch (tier) {
        case 1: return {
            border: "border-stone-300 dark:border-stone-700", name: "text-foreground", avatarOuter: "", avatarInner: "",
            bgClass: "bg-white dark:bg-black/40"
        };
        case 2: return {
            border: "border-slate-300 dark:border-slate-600 shadow-sm", name: "text-slate-600 dark:text-slate-300", avatarOuter: "ring-2 ring-slate-200", avatarInner: "",
            bgClass: "bg-slate-50 dark:bg-slate-900/50"
        };
        case 3: return {
            border: "border-slate-400 dark:border-slate-500 shadow-[0_0_10px_rgba(148,163,184,0.3)]", name: "text-slate-700 dark:text-slate-300 font-extrabold",
            avatarOuter: "ring-2 ring-slate-300 dark:ring-slate-700 ring-offset-1 ring-offset-background", avatarInner: "",
            bgClass: "bg-gradient-to-b from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900"
        };
        case 4: return {
            border: "border-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.3)]", name: "text-emerald-700 dark:text-emerald-400 font-extrabold",
            avatarOuter: "ring-2 ring-emerald-300 ring-offset-1 ring-offset-background", avatarInner: "ring-2 ring-inset ring-emerald-200/50",
            bgClass: "bg-gradient-to-b from-emerald-50 to-green-100 dark:from-emerald-900/40 dark:to-green-950/40"
        };
        case 5: return {
            border: "border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)] animate-float", name: "text-emerald-600 dark:text-emerald-300 font-black",
            avatarOuter: "ring-2 ring-emerald-400 ring-offset-2 ring-offset-background", avatarInner: "ring-2 ring-inset ring-emerald-200/50",
            bgClass: "bg-gradient-to-tr from-emerald-100 to-teal-50 dark:from-emerald-900/50 dark:to-teal-950/50 relative overflow-hidden animate-gradient-xy"
        };
        case 6: return {
            border: "border-rose-400 shadow-[0_0_18px_rgba(251,113,133,0.5)] animate-float", name: "text-rose-600 dark:text-rose-300 font-black",
            avatarOuter: "ring-2 ring-rose-400 ring-offset-2 ring-offset-background", avatarInner: "ring-2 ring-inset ring-rose-200/50",
            bgClass: "bg-gradient-to-bl from-rose-100 to-pink-50 dark:from-rose-900/50 dark:to-pink-950/50 relative overflow-hidden animate-gradient-xy",
            portal: "w-16 h-3 bg-rose-400/40 blur-md rounded-full animate-pulse"
        };
        case 7: return {
            border: "border-blue-400 shadow-[0_0_20px_rgba(96,165,250,0.5)] animate-pulse-glow", name: "text-blue-700 dark:text-blue-300 font-black",
            avatarOuter: "ring-2 ring-blue-400 ring-offset-2 ring-offset-background", avatarInner: "ring-2 ring-inset ring-blue-200/50",
            bgClass: "bg-gradient-to-br from-blue-100 to-cyan-50 dark:from-blue-900/50 dark:to-cyan-950/50 relative overflow-hidden animate-gradient-xy",
            portal: "w-20 h-4 bg-blue-400/50 blur-md rounded-[100%] animate-pulse",
            shapes: [
                { pos: "-top-14 -left-14 w-28 h-28", anim: "animate-spin-slow", classes: "bg-blue-400/50" },
                { pos: "-bottom-14 -right-14 w-28 h-28", anim: "animate-spin-slow-reverse", classes: "bg-blue-400/50" }
            ]
        };
        case 8: return {
            border: "border-indigo-400 border-2 shadow-[0_0_22px_rgba(129,140,248,0.6)] animate-float", name: "text-indigo-600 dark:text-indigo-300 font-black",
            avatarOuter: "ring-4 ring-indigo-400 ring-offset-2 ring-offset-background", avatarInner: "ring-2 ring-inset ring-indigo-200/50",
            bgClass: "bg-gradient-to-tr from-indigo-100 to-blue-50 dark:from-indigo-900/50 dark:to-blue-950/50 relative overflow-hidden animate-gradient-xy",
            portal: "w-24 h-4 bg-indigo-500/50 blur-md rounded-[100%] animate-pulse",
            shapes: [
                { pos: "-top-16 -left-16 w-32 h-32", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-tr from-indigo-400/70 to-blue-400/70 [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" },
                { pos: "-bottom-16 -right-16 w-32 h-32", anim: "animate-spin-slow", classes: "bg-gradient-to-bl from-indigo-400/70 to-blue-400/70 [clip-path:polygon(50%_0%,0%_100%,100%_100%)]" }
            ]
        };
        case 9: return {
            border: "border-violet-500 border-2 shadow-[0_0_25px_rgba(139,92,246,0.6)] animate-pulse-glow", name: "text-violet-700 dark:text-violet-300 font-black",
            avatarOuter: "ring-4 ring-violet-500 ring-offset-2 ring-offset-background", avatarInner: "ring-2 ring-inset ring-violet-200/50",
            bgClass: "bg-gradient-to-bl from-violet-100 to-purple-50 dark:from-violet-900/60 dark:to-purple-950/60 relative overflow-hidden animate-gradient-xy",
            portal: "w-24 h-5 bg-violet-500/50 blur-md rounded-[100%] animate-pulse",
            shapes: [
                { pos: "-top-20 -left-20 w-40 h-40", anim: "animate-spin-slow", classes: "bg-gradient-to-br from-violet-400/70 to-purple-400/70 [clip-path:polygon(50%_0%,100%_50%,50%_100%,0%_50%)]" },
                { pos: "-bottom-20 -right-20 w-40 h-40", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-tl from-violet-400/70 to-purple-400/70 [clip-path:polygon(50%_0%,100%_50%,50%_100%,0%_50%)]" }
            ]
        };
        case 10: return {
            border: "border-purple-500 border-2 shadow-[0_0_30px_rgba(168,85,247,0.7)] animate-float", name: "text-purple-700 dark:text-purple-300 font-black",
            avatarOuter: "ring-4 ring-purple-500 ring-offset-2 ring-offset-background shadow-[0_0_20px_rgba(168,85,247,0.5)]", avatarInner: "ring-2 ring-inset ring-white/50",
            bgClass: "bg-gradient-to-br from-purple-100 via-fuchsia-50 to-purple-100 dark:from-purple-950/60 dark:via-fuchsia-900/30 dark:to-purple-950/60 relative overflow-hidden animate-gradient-xy",
            portal: "w-24 h-5 bg-purple-500/60 blur-md rounded-[100%] animate-pulse",
            shapes: [
                { pos: "-top-24 -left-24 w-48 h-48", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-r from-purple-400/80 to-fuchsia-400/80 [clip-path:polygon(25%_0%,75%_0%,100%_50%,75%_100%,25%_100%,0%_50%)]" },
                { pos: "-bottom-24 -right-24 w-48 h-48", anim: "animate-spin-slow", classes: "bg-gradient-to-l from-purple-400/80 to-fuchsia-400/80 [clip-path:polygon(25%_0%,75%_0%,100%_50%,75%_100%,25%_100%,0%_50%)]" }
            ]
        };
        case 11: return {
            border: "border-fuchsia-500 border-2 shadow-[0_0_35px_rgba(217,70,239,0.7)] animate-pulse-glow", name: "text-fuchsia-700 dark:text-fuchsia-300 font-black",
            avatarOuter: "ring-4 ring-fuchsia-500 ring-offset-2 ring-offset-fuchsia-100 dark:ring-offset-fuchsia-900/50 shadow-[0_0_25px_rgba(217,70,239,0.6)]", avatarInner: "ring-2 ring-inset ring-white/50",
            bgClass: "bg-gradient-to-tl from-fuchsia-100 via-pink-50 to-fuchsia-100 dark:from-fuchsia-950/60 dark:via-pink-900/30 dark:to-fuchsia-950/60 relative overflow-hidden animate-gradient-xy",
            portal: "w-28 h-6 bg-fuchsia-500/60 blur-md rounded-[100%] animate-pulse",
            shapes: [
                { pos: "-top-28 -left-28 w-56 h-56", anim: "animate-spin-slow", classes: "bg-gradient-to-br from-fuchsia-500/80 to-pink-500/80 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]" },
                { pos: "-bottom-28 -right-28 w-56 h-56", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-tl from-fuchsia-500/80 to-pink-500/80 [clip-path:polygon(30%_0%,70%_0%,100%_30%,100%_70%,70%_100%,30%_100%,0%_70%,0%_30%)]" }
            ]
        };
        case 12: return {
            border: "border-pink-500 border-2 shadow-[0_0_40px_rgba(236,72,153,0.8)] animate-float", name: "text-pink-700 dark:text-pink-300 font-black drop-shadow-md",
            avatarOuter: "ring-4 ring-pink-500 ring-offset-2 ring-offset-pink-100 dark:ring-offset-pink-900/50 shadow-[0_0_30px_rgba(236,72,153,0.7)]", avatarInner: "ring-2 ring-inset ring-white/30",
            bgClass: "bg-gradient-to-bl from-pink-100 via-rose-50 to-pink-100 dark:from-pink-950/60 dark:via-rose-900/30 dark:to-pink-950/60 relative overflow-hidden animate-gradient-xy",
            portal: "w-28 h-6 bg-pink-500/70 blur-md rounded-[100%] animate-pulse",
            shapes: [
                { pos: "-top-32 -left-32 w-64 h-64", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-tr from-pink-500/80 to-rose-400/80 [clip-path:polygon(50%_0%,60%_40%,100%_50%,60%_60%,50%_100%,40%_60%,0%_50%,40%_40%)]" },
                { pos: "-bottom-32 -right-32 w-64 h-64", anim: "animate-spin-slow", classes: "bg-gradient-to-bl from-pink-500/80 to-rose-400/80 [clip-path:polygon(50%_0%,60%_40%,100%_50%,60%_60%,50%_100%,40%_60%,0%_50%,40%_40%)]" }
            ]
        };
        case 13: return {
            border: "border-rose-500 border-2 shadow-[0_0_45px_rgba(244,63,94,0.8)] animate-pulse-glow", name: "text-rose-700 dark:text-rose-300 font-black drop-shadow-lg",
            avatarOuter: "ring-4 ring-rose-500 ring-offset-4 ring-offset-rose-100 dark:ring-offset-rose-900/50 shadow-[0_0_35px_rgba(244,63,94,0.8)]", avatarInner: "ring-2 ring-inset ring-rose-200/50 animate-spin-slow",
            bgClass: "bg-gradient-to-tr from-rose-100 via-red-50 to-rose-100 dark:from-rose-950/60 dark:via-red-900/30 dark:to-rose-950/60 relative overflow-hidden animate-gradient-xy",
            portal: "w-32 h-6 bg-rose-500/70 blur-md rounded-[100%] animate-pulse",
            shapes: [
                { pos: "-top-40 -left-40 w-[20rem] h-[20rem]", anim: "animate-spin-slow", classes: "bg-gradient-to-br from-rose-500/80 via-red-500/80 to-rose-500/80 [clip-path:polygon(50%_0%,65%_35%,100%_50%,65%_65%,50%_100%,35%_65%,0%_50%,35%_35%)]" },
                { pos: "-bottom-40 -right-40 w-[20rem] h-[20rem]", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-tl from-rose-500/80 via-red-500/80 to-rose-500/80 [clip-path:polygon(50%_0%,65%_35%,100%_50%,65%_65%,50%_100%,35%_65%,0%_50%,35%_35%)]" }
            ]
        };
        case 14: return {
            border: "border-red-500 border-2 shadow-[0_0_50px_rgba(239,68,68,0.9)] animate-float", name: "text-red-700 dark:text-red-300 font-black drop-shadow-xl",
            avatarOuter: "ring-4 ring-red-500 ring-offset-4 ring-offset-red-100 dark:ring-offset-red-900/50 shadow-[0_0_40px_rgba(239,68,68,0.9)]", avatarInner: "ring-2 ring-inset ring-red-200/50 animate-spin-slow-reverse",
            bgClass: "bg-gradient-to-bl from-red-100 via-orange-50 to-red-100 dark:from-red-950/60 dark:via-orange-900/30 dark:to-red-950/60 relative overflow-hidden animate-gradient-xy",
            portal: "w-32 h-6 bg-red-500/70 blur-md rounded-[100%] animate-pulse",
            shapes: [
                { pos: "-top-44 -left-44 w-[22rem] h-[22rem]", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-r from-red-500/90 via-orange-500/90 to-red-500/90 [clip-path:polygon(50%_0%,75%_25%,100%_50%,75%_75%,50%_100%,25%_75%,0%_50%,25%_25%)]" },
                { pos: "-bottom-44 -right-44 w-[22rem] h-[22rem]", anim: "animate-spin-slow", classes: "bg-gradient-to-l from-red-500/90 via-orange-500/90 to-red-500/90 [clip-path:polygon(50%_0%,75%_25%,100%_50%,75%_75%,50%_100%,25%_75%,0%_50%,25%_25%)]" }
            ]
        };
        case 15: return {
            border: "border-orange-500 border-2 shadow-[0_0_55px_rgba(249,115,22,0.9)] animate-pulse-glow", name: "text-orange-700 dark:text-orange-300 font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]",
            avatarOuter: "ring-4 ring-orange-500 ring-offset-4 ring-offset-orange-100 dark:ring-offset-orange-900/50 shadow-[0_0_45px_rgba(249,115,22,0.9)]", avatarInner: "ring-4 ring-amber-400/50 animate-spin-slow",
            bgClass: "bg-gradient-to-br from-orange-100 via-amber-100 to-yellow-100 dark:from-orange-950/60 dark:via-amber-950/60 dark:to-yellow-950/60 relative overflow-hidden animate-gradient-xy",
            portal: "w-36 h-7 bg-orange-500/80 blur-md rounded-[100%] animate-pulse",
            shapes: [
                { pos: "-top-48 -left-48 w-[24rem] h-[24rem]", anim: "animate-spin-slow", classes: "bg-gradient-to-tr from-orange-500/90 via-yellow-400/90 to-orange-500/90 [clip-path:polygon(50%_0%,80%_10%,100%_35%,100%_65%,80%_90%,50%_100%,20%_90%,0%_65%,0%_35%,20%_10%)]" },
                { pos: "-bottom-48 -right-48 w-[24rem] h-[24rem]", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-bl from-orange-500/90 via-yellow-400/90 to-orange-500/90 [clip-path:polygon(50%_0%,80%_10%,100%_35%,100%_65%,80%_90%,50%_100%,20%_90%,0%_65%,0%_35%,20%_10%)]" }
            ]
        };
        case 16: return {
            border: "border-amber-500 border-2 shadow-[0_0_60px_rgba(245,158,11,1)] animate-float", name: "text-amber-700 dark:text-amber-300 font-black drop-shadow-[0_2px_5px_rgba(0,0,0,0.6)]",
            avatarOuter: "ring-4 ring-amber-500 ring-offset-4 ring-offset-amber-100 dark:ring-offset-amber-900/50 shadow-[0_0_50px_rgba(245,158,11,1)]", avatarInner: "ring-4 ring-yellow-400/60 animate-spin-slow-reverse",
            bgClass: "bg-gradient-to-tr from-amber-100 via-yellow-100 to-orange-100 dark:from-amber-950/60 dark:via-yellow-950/60 dark:to-orange-950/60 relative overflow-hidden animate-gradient-xy before:absolute before:inset-0 before:bg-[linear-gradient(rgba(255,255,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.3)_1px,transparent_1px)] dark:before:bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] before:bg-[size:24px_24px] before:animate-float",
            portal: "w-36 h-7 bg-amber-500/80 blur-md rounded-[100%] animate-pulse-glow",
            shapes: [
                { pos: "-top-52 -left-52 w-[26rem] h-[26rem]", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-br from-amber-500 via-yellow-400 to-amber-500 [clip-path:polygon(50%_0%,65%_15%,90%_20%,80%_40%,100%_50%,80%_60%,90%_80%,65%_85%,50%_100%,35%_85%,10%_80%,20%_60%,0%_50%,20%_40%,10%_20%,35%_15%)]" },
                { pos: "-bottom-52 -right-52 w-[26rem] h-[26rem]", anim: "animate-spin-slow", classes: "bg-gradient-to-tl from-amber-500 via-yellow-400 to-amber-500 [clip-path:polygon(50%_0%,65%_15%,90%_20%,80%_40%,100%_50%,80%_60%,90%_80%,65%_85%,50%_100%,35%_85%,10%_80%,20%_60%,0%_50%,20%_40%,10%_20%,35%_15%)]" }
            ]
        };
        case 17: return {
            border: "border-cyan-400 border-2 shadow-[0_0_65px_rgba(34,211,238,1)] animate-pulse-glow", name: "text-cyan-700 dark:text-cyan-300 font-black drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]",
            avatarOuter: "ring-4 ring-cyan-400 ring-offset-4 ring-offset-cyan-100 dark:ring-offset-cyan-900/50 shadow-[0_0_55px_rgba(34,211,238,1)]", avatarInner: "ring-4 ring-blue-400/60 animate-spin-slow",
            bgClass: "bg-gradient-to-br from-cyan-100 via-sky-100 to-blue-100 dark:from-cyan-950/60 dark:via-sky-950/60 dark:to-blue-950/60 relative overflow-hidden animate-gradient-xy before:absolute before:inset-0 before:bg-[linear-gradient(rgba(255,255,255,0.4)_2px,transparent_2px),linear-gradient(90deg,rgba(255,255,255,0.4)_2px,transparent_2px)] dark:before:bg-[linear-gradient(rgba(255,255,255,0.1)_2px,transparent_2px),linear-gradient(90deg,rgba(255,255,255,0.1)_2px,transparent_2px)] before:bg-[size:32px_32px] before:animate-float",
            portal: "w-40 h-8 bg-cyan-500/80 blur-lg rounded-[100%] animate-pulse-glow",
            shapes: [
                { pos: "-top-60 -left-60 w-[30rem] h-[30rem]", anim: "animate-spin-slow", classes: "bg-gradient-to-r from-cyan-400/90 via-blue-500/90 to-cyan-400/90 [clip-path:polygon(50%_0%,53%_47%,100%_50%,53%_53%,50%_100%,47%_53%,0%_50%,47%_47%)]" },
                { pos: "-bottom-60 -right-60 w-[30rem] h-[30rem]", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-l from-cyan-400/90 via-blue-500/90 to-cyan-400/90 [clip-path:polygon(50%_0%,53%_47%,100%_50%,53%_53%,50%_100%,47%_53%,0%_50%,47%_47%)]" }
            ]
        };
        case 18: return {
            border: "border-sky-500 border-2 shadow-[0_0_70px_rgba(14,165,233,1)] animate-float", name: "text-sky-700 dark:text-sky-300 font-black drop-shadow-[0_2px_7px_rgba(0,0,0,0.6)]",
            avatarOuter: "ring-4 ring-sky-500 ring-offset-4 ring-offset-sky-100 dark:ring-offset-sky-900/50 shadow-[0_0_60px_rgba(14,165,233,1)]", avatarInner: "ring-4 ring-indigo-400/60 animate-spin-slow-reverse",
            bgClass: "bg-gradient-to-tl from-sky-100 via-indigo-100 to-violet-100 dark:from-sky-950/60 dark:via-indigo-950/60 dark:to-violet-950/60 relative overflow-hidden animate-gradient-xy before:absolute before:inset-0 before:bg-[linear-gradient(rgba(255,255,255,0.4)_2px,transparent_2px),linear-gradient(90deg,rgba(255,255,255,0.4)_2px,transparent_2px)] dark:before:bg-[linear-gradient(rgba(255,255,255,0.1)_2px,transparent_2px),linear-gradient(90deg,rgba(255,255,255,0.1)_2px,transparent_2px)] before:bg-[size:32px_32px] before:animate-float",
            portal: "w-44 h-8 bg-sky-500/80 blur-lg rounded-[100%] animate-pulse-glow",
            shapes: [
                { pos: "-top-[17rem] -left-[17rem] w-[34rem] h-[34rem]", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-br from-sky-400/90 via-indigo-500/90 to-sky-400/90 [clip-path:polygon(35%_0%,65%_0%,65%_35%,100%_35%,100%_65%,65%_65%,65%_100%,35%_100%,35%_65%,0%_65%,0%_35%,35%_35%)]" },
                { pos: "-bottom-[17rem] -right-[17rem] w-[34rem] h-[34rem]", anim: "animate-spin-slow", classes: "bg-gradient-to-tl from-sky-400/90 via-indigo-500/90 to-sky-400/90 [clip-path:polygon(35%_0%,65%_0%,65%_35%,100%_35%,100%_65%,65%_65%,65%_100%,35%_100%,35%_65%,0%_65%,0%_35%,35%_35%)]" }
            ]
        };
        case 19: return {
            border: "border-purple-500 border-2 shadow-[0_0_80px_rgba(168,85,247,1)] animate-pulse-glow", name: "text-purple-700 dark:text-purple-300 font-black drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]",
            avatarOuter: "ring-4 ring-purple-500 ring-offset-4 ring-offset-fuchsia-100 dark:ring-offset-fuchsia-900/50 shadow-[0_0_70px_rgba(168,85,247,1)]", avatarInner: "ring-4 ring-pink-400/60 animate-spin-slow",
            bgClass: "bg-gradient-to-br from-purple-100 via-fuchsia-100 to-pink-100 dark:from-purple-950/60 dark:via-fuchsia-950/60 dark:to-pink-950/60 relative overflow-hidden animate-gradient-xy before:absolute before:inset-0 before:bg-[linear-gradient(rgba(255,255,255,0.4)_2px,transparent_2px),linear-gradient(90deg,rgba(255,255,255,0.4)_2px,transparent_2px)] dark:before:bg-[linear-gradient(rgba(255,255,255,0.1)_2px,transparent_2px),linear-gradient(90deg,rgba(255,255,255,0.1)_2px,transparent_2px)] before:bg-[size:32px_32px] before:animate-float",
            portal: "w-48 h-10 bg-purple-500/90 blur-xl rounded-[100%] animate-pulse-glow",
            shapes: [
                { pos: "-top-[20rem] -left-[20rem] w-[40rem] h-[40rem]", anim: "animate-spin-slow", classes: "bg-gradient-to-tr from-purple-500/90 via-pink-500/90 to-purple-500/90 [clip-path:polygon(50%_0%,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]" },
                { pos: "-bottom-[20rem] -right-[20rem] w-[40rem] h-[40rem]", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-bl from-purple-500/90 via-pink-500/90 to-purple-500/90 [clip-path:polygon(50%_0%,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]" }
            ]
        };
        case 20: return {
            border: "border-orange-600 border-4 shadow-[0_0_100px_rgba(234,88,12,1)] animate-pulse-glow", name: "text-orange-700 dark:text-orange-300 font-black drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]",
            avatarOuter: "ring-4 ring-orange-600 ring-offset-4 ring-offset-orange-200 dark:ring-offset-orange-900/80 shadow-[0_0_90px_rgba(234,88,12,1)]", avatarInner: "ring-4 ring-yellow-400/80 animate-spin-slow",
            bgClass: "bg-gradient-to-tr from-orange-200 via-red-200 to-yellow-200 dark:from-orange-900/80 dark:via-red-900/80 dark:to-yellow-900/80 relative overflow-hidden animate-gradient-xy before:absolute before:inset-0 before:bg-[linear-gradient(rgba(255,255,255,0.5)_3px,transparent_3px),linear-gradient(90deg,rgba(255,255,255,0.5)_3px,transparent_3px)] dark:before:bg-[linear-gradient(rgba(255,255,255,0.2)_3px,transparent_3px),linear-gradient(90deg,rgba(255,255,255,0.2)_3px,transparent_3px)] before:bg-[size:40px_40px] before:animate-float",
            portal: "w-56 h-12 bg-orange-600/90 blur-xl rounded-[100%] animate-pulse-glow",
            shapes: [
                { pos: "-top-[24rem] -left-[24rem] w-[48rem] h-[48rem]", anim: "animate-spin-slow", classes: "border-[60px] border-orange-500/80 rounded-full" },
                { pos: "-bottom-[18rem] -right-[18rem] w-[36rem] h-[36rem]", anim: "animate-spin-slow-reverse", classes: "bg-gradient-to-tr from-yellow-400/90 to-orange-600/90 rounded-[4rem] rotate-45 shadow-[0_0_80px_rgba(234,88,12,0.8)]" }
            ]
        };
        default: return {
            border: "border-stone-300 dark:border-stone-700", name: "text-foreground", avatarOuter: "", avatarInner: "",
            bgClass: "bg-white dark:bg-black/40"
        };
    }
}
