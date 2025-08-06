import { Box } from '@mui/material';
import { useState } from 'react';
import Loader from './Loader';

interface GoogleMapProps {
    lat: string;
    lng: string;
}

const GoogleMap = ({ lat, lng }: GoogleMapProps) => {
    const [loaded, setLoaded] = useState(false);

    return (
        <Box sx={{ position: 'relative', width: '100%', height: 200, borderRadius: 2, overflow: 'hidden' }}>
            {!loaded && (
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        backgroundColor: 'rgba(255,255,255,0.6)',
                        zIndex: 1,
                    }}
                >
                    <Loader />
                </Box>
            )}
            <iframe
                title="Google Map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${lat},${lng}&hl=es;z=14&output=embed`}
                onLoad={() => setLoaded(true)}
            />
        </Box>
    );
};

export default GoogleMap;