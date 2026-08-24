import { Link } from "react-router-dom";
function DataTable({
    columns,
    data,
}) {

    return (

        <table className="table table-bordered table-hover">

            <thead>

            <tr>

                {

                    columns.map(column => (

                        <th key={column.key}>

                            {column.title}

                        </th>

                    ))

                }

                <th width="120">

                    Action

                </th>

            </tr>

            </thead>

            <tbody>
            {
                data.length === 0
                ?
                <tr>
                    <td
                        colSpan={columns.length + 1}
                        className="text-center"
                    > No Record Found

                    </td>
                </tr>
                :
                data.map(row => (
                    <tr key={row.id}>
                        {
                            columns.map(column => (
                                <td key={column.key}>
                                    {
                                        column.render
                                        ?
                                        column.render(row)
                                        :
                                        row[column.key]
                                    }
                                </td>
                            ))
                        }
                        <td className="">
                            <Link
                                to={`/products/edit/${row.id}`}
                                className="btn btn-secondary btn-sm me-2"
                            >
                                <i className="bi bi-pencil-square me-1"></i>
                            </Link>
                            <button
                                className="btn btn-danger btn-sm"
                            >
                               <i className="bi bi-trash"></i>
                                
                            </button>
                        </td>
                    </tr>
                ))
            }

            </tbody>

        </table>

    );

}

export default DataTable;