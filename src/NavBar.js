
function NavBar(props) {
    return (
       
        <div className="navBar"
        style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            columnGap: '10%',
            // backgroundColor: '#fbf7f5',
            opacity: '.96'
            
        }}>
            <h4 style={{
                borderBottom: props.scrollPosition <= 780 ? '1px solid #090508' : 'none'
            }} onClick={props.scrollToHome}>Home</h4>

            <h4 style={{
                borderBottom: props.scrollPosition > 780 && props.scrollPosition <= 1300 ? '1px solid #090508' : 'none'
            }} onClick={props.scrollToAbout}>About</h4>
            <h4 onClick={props.scrollToGallery}>Gallery</h4>
            <h4 onClick={props.scrollToContact}>Contact</h4>
        </div>
        
    )
}

export default NavBar;