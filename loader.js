// WASM Loader
const status = document.getElementById('status');
const content = document.getElementById('wasm-content');

// Update this to point to your WASM file
const WASM_FILE = 'life.wasm';

async function loadWasm() {
    try {
        status.textContent = 'Fetching WASM module...';
        
        const response = await fetch(WASM_FILE);
        if (!response.ok) {
            throw new Error(`Failed to fetch WASM file: ${response.status} ${response.statusText}`);
        }
        
        const wasmBytes = await response.arrayBuffer();
        status.textContent = 'Compiling WASM module...';
        
        const wasmModule = await WebAssembly.compile(wasmBytes);
        status.textContent = 'Instantiating WASM module...';
        
        // Import object for WASM module
        // Customize this based on your WASM module's requirements
        const importObject = {
            env: {
                // Add any required imports here
                // Example:
                // consoleLog: (arg) => console.log(arg),
            }
        };
        
        const wasmInstance = await WebAssembly.instantiate(wasmModule, importObject);
        
        status.textContent = 'WASM module loaded successfully!';
        status.className = 'success';
        
        // Access exported functions
        // Example: wasmInstance.exports.functionName();
        
        // Store instance globally if needed
        window.wasmInstance = wasmInstance;
        
        console.log('Available exports:', Object.keys(wasmInstance.exports));
        
        // Initialize your app here
        initApp(wasmInstance);
        
    } catch (error) {
        status.textContent = `Error: ${error.message}`;
        status.className = 'error';
        console.error('WASM loading error:', error);
    }
}

function initApp(instance) {
    // Initialize your application with the WASM instance
    // Example: call exported functions, set up UI, etc.
    
    content.innerHTML = '<p>WASM module ready. Check console for available exports.</p>';
    
    // Example: If your WASM exports a function called 'start'
    // if (instance.exports.start) {
    //     instance.exports.start();
    // }
}

// Load WASM when page is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadWasm);
} else {
    loadWasm();
}
