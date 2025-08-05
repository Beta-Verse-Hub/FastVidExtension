const button = document.getElementById("extensionSpeedButton");
const statusText = document.querySelector("h4");
const speedInput = document.getElementById("extensionSpeedMultiplierInput");

if (button) {
    button.addEventListener("click", () => {
        statusText.innerHTML = "Speeding up video...";
        const speedMultiplier = parseFloat(speedInput.value);

        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            const tabId = tabs[0].id;
            
            chrome.scripting.executeScript({
                target: { tabId: tabId },
                function: setVideoSpeed,
                args: [speedMultiplier]
            }, (results) => {
                const result = results[0]?.result;
                console.log(result);

                if (result) {
                    statusText.innerHTML = result.message;
                } else {
                    statusText.innerHTML = "Error speeding up videos.";
                }

                setTimeout(() => {
                    statusText.innerHTML = "Click to speed up the video";
                }, 2000);
            });
        });
    });
}

function setVideoSpeed(speedMultiplier) {
    const videos = document.querySelectorAll("video");
    if (videos.length > 0) {
        videos.forEach(video => {
            video.playbackRate = parseFloat(speedMultiplier);
        });
        return { status: "done", message: "Videos sped up successfully." };
    } else {
        return { status: "no-videos", message: "There are no videos on this page." };
    }
}