import { useState } from "react";
import React from "react";

const Table = () => {
    const [data, setData] = useState([
        {
            id: "id",
            name: "name",
            number: "number",
        },
    ]);

    const [input, setInput] = useState({
        id: "",
        name: "",
        number: "",
    });

    function handleChange(e) {
        setInput((pre) => ({
            ...pre,
            [e.target.name]: e.target.value,
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (Object.values(input).every((item) => item.length !== 0)) {
            setData((pre) => [...pre, input]);

            setInput({
                id: "",
                name: "",
                number: "",
            });
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
            <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-3xl">
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Id :
                        </label>

                        <input
                            type="number"
                            name="id"
                            value={input.id}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Name :
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={input.name}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Number :
                        </label>

                        <input
                            type="number"
                            name="number"
                            value={input.number}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
                        type="submit"
                    >
                        Add
                    </button>
                </form>

                <section className="mt-8 overflow-x-auto">
                    <table className="w-full border border-gray-300 rounded-lg overflow-hidden shadow-md">
                        <tbody>
                            {data.map((item) => (
                                <tr
                                    key={item.id}
                                    className="border-b hover:bg-gray-100 transition"
                                >
                                    <td className="px-4 py-3 border-r">
                                        {item.id}
                                    </td>
                                    <td className="px-4 py-3 border-r">
                                        {item.name}
                                    </td>
                                    <td className="px-4 py-3">
                                        {item.number}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </div>
        </div>
    );
};

export default Table;