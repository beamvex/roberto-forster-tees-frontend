import Button from '@mui/material/Button';

export default function LoginRegisterButton() {

    function doSomething() {
        fetch('http://localhost:8084/timezones')
            .then(response => response.json())
            .then(data => console.log(data));

        window.location.href = 'https://test1976.eu.auth0.com/authorize?response_type=code&client_id=NW86BJORlnKa4R9lEMXrvnl4wVUphUsu&redirect_uri=https://localhost:3000/callback&state=STATE';
    }

    return <Button href="#" variant="outlined" sx={{ my: 1, mx: 1.5 }} onClick={doSomething}>
        Login/Register
    </Button>;

}