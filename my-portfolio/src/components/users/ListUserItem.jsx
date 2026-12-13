import { Link } from "react-router-dom";
import { remove } from "../../datasource/api-user";
import { isAuthenticated } from "../auth/auth-helper";


function ListUserItem({ user, onRemove }) {

    const handleRemove = (id) => {

        if (!isAuthenticated())
            window.alert('You are not authenticated. Please, proceed with sign-in first.')
        else
            if (window.confirm('Are you sure you want to delete this user?')) {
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
            <td className="text-center"> {user.firstName || ''} </td>
            <td className="text-center"> {user.lastName || ''} </td>
            <td className="text-center"> {user.email || ''} </td>
            <td className="text-center"> {user.admin ? 'Yes' : 'No'} </td>
            <td className="text-center"> {user.created ? new Date(user.created).toLocaleDateString() : ''} </td>
            <td className="text-center">
                <Link className="btn bg-primary btn-primary btn-sm" to={'/users/edit/' + user.id}>
                    <i className="fas fa-pencil-alt"></i>
                </Link>
            </td>
            <td className="text-center">
                <button
                    className="btn bg-danger btn-danger btn-sm"
                    onClick={() => handleRemove(user.id)}>
                    <i className="fas fa-trash-alt"></i>
                </button>
            </td>
        </tr>
    );
}

export default ListUserItem;
