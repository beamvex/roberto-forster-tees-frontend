import Button from '@mui/material/Button';

export default function LoginRegisterButton() {

    function doSomething() {
        fetch('https://localhost:8084/login')
            .then(response => response.json())
            .then(data => {
                console.log(data)
                window.location.href = data.redirectUrl;
            });

        //
    }

    return <Button href="#" variant="outlined" sx={{ my: 1, mx: 1.5 }} onClick={doSomething}>
        Login/Register
    </Button>;

}