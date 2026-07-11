// ==UserScript==
// @name         Searxhtify
// @namespace    https://example.com
// @version      1.0
// @description  Spotify UI concept
// @match        https://open.spotify.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    document.title = "Searxhtify";

    // ----------------------------
    // Fake Loading Screen
    // ----------------------------
    const loading = document.createElement("div");
    loading.style = `
        position:fixed;
        inset:0;
        background:#111;
        color:#1DB954;
        display:flex;
        flex-direction:column;
        align-items:center;
        justify-content:center;
        z-index:999999;
        font-family:Arial,sans-serif;
    `;

    loading.innerHTML = `
        <h1 style="font-size:60px;">Searxhtify</h1>
        <div style="width:350px;height:18px;background:#333;border-radius:10px;overflow:hidden;">
            <div id="sxBar" style="width:0%;height:100%;background:#1DB954;"></div>
        </div>
        <p id="sxText">Loading...</p>
    `;

    document.body.appendChild(loading);

    let p = 0;
    const interval = setInterval(() => {
        p += Math.random() * 18;
        document.getElementById("sxBar").style.width = Math.min(p,100)+"%";

        if (p >= 100) {
            clearInterval(interval);
            document.getElementById("sxText").innerText="Welcome!";
            setTimeout(()=>{
                loading.remove();
            },500);
        }
    },120);

    // ----------------------------
    // GUI
    // ----------------------------

    const gui = document.createElement("div");
    gui.style = `
        position:fixed;
        top:50%;
        left:50%;
        transform:translate(-50%,-50%);
        width:500px;
        background:#181818;
        color:white;
        border-radius:12px;
        padding:20px;
        z-index:999998;
        display:none;
        font-family:Arial;
        box-shadow:0 0 25px black;
    `;

    gui.innerHTML = `
        <h2>Searxhtify Info</h2>

        <p><b>Song:</b> <span id="songName">Unknown</span></p>
        <p><b>Artist:</b> <span id="artistName">Unknown</span></p>

        <hr>

        <button id="artistWiki">Search Artist Wiki</button>
        <button id="songWiki">Search Song Wiki</button>

        <div id="facts" style="margin-top:15px;">
            Press a button to open Wikipedia.
        </div>

        <br>

        <button id="closeGUI">Close</button>
    `;

    document.body.appendChild(gui);

    function getSong() {

        let title = "Unknown";
        let artist = "Unknown";

        const titleElement =
            document.querySelector('[data-testid="context-item-info-title"]') ||
            document.querySelector("a[data-testid='context-item-link']");

        if(titleElement)
            title = titleElement.textContent;

        const artistElement =
            document.querySelector('[data-testid="context-item-info-subtitles"] a');

        if(artistElement)
            artist = artistElement.textContent;

        return {title,artist};
    }

    function updateInfo(){

        const info = getSong();

        document.getElementById("songName").textContent = info.title;
        document.getElementById("artistName").textContent = info.artist;

        document.getElementById("artistWiki").onclick=()=>{
            window.open(
                "https://en.wikipedia.org/wiki/Special:Search?search="+
                encodeURIComponent(info.artist)
            );
        };

        document.getElementById("songWiki").onclick=()=>{
            window.open(
                "https://en.wikipedia.org/wiki/Special:Search?search="+
                encodeURIComponent(info.title+" song")
            );
        };

    }

    document.addEventListener("keydown",(e)=>{

        if(e.key==="F2"){

            e.preventDefault();

            updateInfo();

            gui.style.display=
                gui.style.display==="none"?"block":"none";
        }

    });

    document.getElementById("closeGUI").onclick=()=>{
        gui.style.display="none";
    };

})();
