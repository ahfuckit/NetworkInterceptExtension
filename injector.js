(function () {
    if (!document.querySelector('script[data-initlogs]')) {
        const script = document.createElement('script');
        script.src = chrome.runtime.getURL('initLogs.js');
        script.setAttribute('data-initlogs', 'true');

        script.onload = () => {
            console.log('initLogs.js injected.');
            if (typeof window.initLogs === 'function') {
                window.initLogs();
            } else {
                console.error('initLogs.js did not expose window.initLogs.');
            }
        };

        document.documentElement.appendChild(script);
    } else {
        console.log('initLogs.js already injected.');
    }
})();
