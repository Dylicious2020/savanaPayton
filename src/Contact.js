function Contact() {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
            <h1>
                Contact
            </h1>
            <form style={{
                display: 'flex',
                flexDirection: 'column',
                width: '20%',
                rowGap: '20px'
            }}>
                <input></input>
                <input></input>
                <input></input>
                <input></input>
            </form>
        </div>
    )
}

export default Contact;