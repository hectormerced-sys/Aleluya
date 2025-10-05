
import React from 'react';

interface AudioPlayerProps {
  src: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ src }) => {
  if (!src) {
    return <p className="text-sm text-gray-500">Audio no disponible.</p>;
  }

  return (
    <div className="w-full mt-2">
      <audio controls className="w-full">
        <source src={src} type="audio/mpeg" />
        Tu navegador no soporta el elemento de audio.
      </audio>
    </div>
  );
};

export default AudioPlayer;
