interface Props {
    imageSrc: string;    
    coffe: {
        name: string;
        description: string;
    }
}


export function Recipe({ imageSrc, coffe }: Props) {  
    return (
        <>
            <img 
            src={imageSrc} 
            alt={coffe.name}
            width={300}
            height={300}
            />
        
            <h2 className="recipe-title">{coffe.name}</h2>
            <p className="recipe-description">{coffe.description}</p>
        </>
    );
}


