import { useEffect, useState } from 'react';
import YouTube from 'react-youtube';

interface Props {
    url: string
}

const VideoPlayer = ({ url }: Props) => {
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        const resizing = () => {
            setWidth(window.innerWidth);
        }

        window.addEventListener('resize', resizing);

        return () => {
            window.removeEventListener('resize', resizing);
        };
    }, []);

    function getYouTubeVideoId() {
        var regExp = /^(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;

        var match = url.match(regExp);

        if (match && match[1]) {
            return match[1];
        }
    }

    const opts = {
        height: '585',
        width: width,
        playerVars: {
            autoplay: 1,
        },
    };

    return (
        <div>
            <YouTube videoId={getYouTubeVideoId()} opts={opts}></YouTube>
        </div>
    )
}

export default VideoPlayer
