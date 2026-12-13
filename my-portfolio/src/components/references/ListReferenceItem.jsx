import { Link } from "react-router-dom";
import { remove } from "../../datasource/api-reference";


function ListReferenceItem({ reference, onRemove }) {

    const handleRemove = (id) => {

        if (window.confirm('Are you sure you want to delete this item?')) {
            remove(id)
                .then((res) => {
                    window.alert(res.message);
                    if (res.success) {
                        onRemove();
                    }
                })
                .catch((err) => {
                    console.log(err);
                    window.alert(err.message);
                })
        }

    }

    return (
        <tr >
            <td className="text-center"> {reference.name || ''} </td>
            <td className="text-center"> {reference.testimonial || ''} </td>
            <td className="text-center"> {reference.position || ''} </td>
            <td className="text-center"> {reference.company || ''} </td>
            <td className="text-center">
                <Link className="btn bg-primary btn-primary btn-sm" to={'/references/edit/' + reference.id}>
                    <i className="fas fa-pencil-alt"></i>
                </Link>
            </td>
            <td className="text-center">
                <button
                    className="btn bg-danger btn-danger btn-sm"
                    onClick={() => handleRemove(reference.id)}>
                    <i className="fas fa-trash-alt"></i>
                </button>
            </td>
        </tr>
    );
}

export default ListReferenceItem;
