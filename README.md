# WorldTV

[Open the site](https://zacism1.github.io/WorldTV/)

Four independent screens for the New Year’s Eve 2026 broadcast in Perth. Start each screen manually. The speaker switches the audio focus. Single view releases the other players to help TVs with limited video decoding. Select Multiview and press play again to restart them.

Free TV is the default. It loads only local assets until you press play. Direct feeds can include broadcaster commercials or sponsorship. WorldTV has no advertising, analytics or automatic fallback to YouTube. The optional [YouTube event wall](https://zacism1.github.io/WorldTV/?mode=youtube) can show platform ads and keeps separate browser preferences.

The page uses the device clock and the fixed Perth midnight of 1 January 2027. Broadcasts can lag, especially TTV News. Rely on the timer for midnight. The Sydney timer links to ABC TV NSW. A greeting appears at Perth midnight, followed by a Perth clock at 1 am. Listings and availability can change by time, region and device. Photos illustrate the cities.

## Running it

Serve the directory over HTTP, for example with `python3 -m http.server 8000`. GitHub Pages publishes the root of main. No build, API keys or backend are needed.

Edit `stations` in `channels.js` to update Free TV. The first four stations form the initial wall. The browser plays HLS from the listed providers directly. NSW and WA use public station redirects from c.mjh.nz. No video is hosted or relayed by this repository. Use the arrow beside the speaker to open the broadcaster site if a feed stops working.

The separate `youtubeShows` list uses YouTube watch IDs. Schedule times are AWST, starting 31 December at 16:00 and ending 1 January before 16:00. The event wall loads the YouTube player only when a video is selected.

## Sources and credits

Free TV listings were adapted from the [iptv-org directory](https://github.com/iptv-org/iptv). [hls.js 1.7.5](https://github.com/video-dev/hls.js) is distributed under Apache 2.0. See hls-LICENSE.txt and Apache-2.0.txt.

The optional event wall uses the official [YouTube IFrame Player](https://developers.google.com/youtube/iframe_api_reference). See the [ABC](https://www.youtube.com/watch?v=mz-QvjKEcxs), [Mediacorp](https://www.mediacorp.sg/letscelebrate), [Taipei](https://2027newyear.travel.taipei/en/) and [ICONSIAM](https://www.youtube.com/watch?v=gb88OJ8A-IM).

Photos under the [Unsplash licence](https://unsplash.com/license)

- Sydney by [Yifan Feng](https://unsplash.com/photos/BlGJbwnU7kM)
- Singapore by [Pang Yuhao](https://unsplash.com/photos/uXW5uWCj_vY)
- Taipei by [Maggie Hung](https://unsplash.com/photos/N-pzv7QmSwI)
- Bangkok by [Moustapha KEBE](https://unsplash.com/photos/llYxynkc08U)

[Flagpedia](https://flagpedia.net/download) flag images. Space Grotesk is distributed under the SIL Open Font License in OFL.txt.
