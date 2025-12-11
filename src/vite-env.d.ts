/// <reference types="vite/client" />

// Vite environment variable declarations
interface ImportMetaEnv {
    readonly VITE_GROQ_API_KEY?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

// Allow importing .gpx files as raw strings
declare module '*.gpx' {
    const content: string;
    export default content;
}

declare module '*?raw' {
    const content: string;
    export default content;
}
