# WorldTV

[Open the site](https://zacism1.github.io/WorldTV/)

Four independent screens for the New Year’s Eve 2026 broadcast in Perth. Start each screen manually. The speaker switches the audio focus. Single view releases the other players to help TVs with limited video decoding. Select Multiview and press play again to restart them.

The clock uses the device clock and the fixed Perth midnight of 1 January 2027. Streams can run behind. A greeting appears at midnight, followed by a Perth clock at 1 am. The default lineup changes to regular broadcasts at 3 pm AWST. Event windows are estimates. YouTube availability, location rules, ads and embedding decisions belong to the broadcasters. City posters are illustrative photos.

## Running it

Serve this directory over HTTP with a static web server, for example `python3 -m http.server 8000`. Visit localhost on that port. The YouTube player requires a valid HTTP referrer. GitHub Pages publishes the root of main. No build, API keys or backend are needed.

Edit `channels.js` to update the programme. The first four entries are the initial wall. Use YouTube watch IDs for embeddable broadcasts. The times are AWST, starting on 31 December at 16:00 and ending on 1 January before 16:00. Channel choices and layout are stored in the viewer’s browser. Use Channels to paste a different YouTube link for one screen.

## Sources and credits

Broadcasts use the official [YouTube IFrame Player](https://developers.google.com/youtube/iframe_api_reference). See the [ABC](https://www.youtube.com/watch?v=mz-QvjKEcxs), [Mediacorp](https://www.mediacorp.sg/letscelebrate), [Taipei](https://2027newyear.travel.taipei/en/) and [ICONSIAM](https://www.youtube.com/watch?v=gb88OJ8A-IM).

Photos under the [Unsplash licence](https://unsplash.com/license)

- Sydney by [Yifan Feng](https://unsplash.com/photos/BlGJbwnU7kM)
- Singapore by [Pang Yuhao](https://unsplash.com/photos/uXW5uWCj_vY)
- Taipei by [Maggie Hung](https://unsplash.com/photos/N-pzv7QmSwI)
- Bangkok by [Moustapha KEBE](https://unsplash.com/photos/llYxynkc08U)

[Flagpedia](https://flagpedia.net/download) flag images. Space Grotesk is distributed under the SIL Open Font License in OFL.txt.
