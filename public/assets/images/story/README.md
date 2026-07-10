# Story slide images

This folder is not used by the app — StoryPhase.jsx imports images directly
from `src/assets/story/` (1.png, 2.png, 3.png, 4.png) so Vite can resolve
and optimise them at build time.

Recommended size: 1600 x 640 px landscape (2.5:1 aspect ratio).
The images render inside a fixed-height frame with object-fit: cover, so
slight cropping top/bottom is normal — keep the main subject centred.
