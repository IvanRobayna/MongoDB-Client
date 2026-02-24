import { API_URL } from "../services/api"

type Props = {
    imageName: string
}

const ImageComponent = ({ imageName }: Props) => {
    return (
        <img
            src={`${API_URL}/images/${imageName}`}
            alt={`Foto de ${imageName}`}
            className="h-20 mx-auto object-contain"
        />
    )
}

export default ImageComponent