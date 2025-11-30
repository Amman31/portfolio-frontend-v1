import './FileUpload.css'

interface Props {
    setImage: (image: File) => void;
}

const FileUpload = ({ setImage }: Props) => {
    return (
        <div style={{ display: 'inline-block', marginTop: '20px' }}>
            <input id="imageUpload" type="file" accept='image/*'
                onChange={(event) => {
                    if (event.target.files && event.target.files.length > 0) {
                        setImage(event.target.files[0]);
                    }
                }} required />
            <label htmlFor="imageUpload" className='uploadButton'>Upload Image</label>
        </div>
    )
}

export default FileUpload
