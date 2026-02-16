import { useNavigate } from "react-router-dom"
import { Button } from "../ui/button"
import { Card, CardContent, CardHeader } from "../ui/card"

const PokeCard = ({ name }: { name: string; url: string }) => {
    const navigate = useNavigate()

    const handleViewDetails = () => {
        navigate(`/pokemon/${name}`)
    }

    return (
        <Card>
            <CardHeader className="capitalize font-semibold">
                {name}
            </CardHeader>

            <CardContent>
                <Button
                    onClick={handleViewDetails}
                    className="w-full bg-accent text-accent-foreground"
                >
                    View Details
                </Button>
            </CardContent>
        </Card>
    )
}

export default PokeCard
