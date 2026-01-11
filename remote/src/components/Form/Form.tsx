import { useImperativeHandle, useRef } from "react";

const Form = ({ ref }) => {
    const formRef = useRef<HTMLFormElement | null>(null);

    useImperativeHandle(ref, () => {
        return {
            submit() {
                formRef.current?.submit();
            },
        };
    }, []);

    return (
        <form
            ref={formRef}
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "6px",
            }}
            onSubmit={(d) => {
                console.log({ d });
            }}
        >
            <h2>Форма сотрудника</h2>

            <label htmlFor="name">Name</label>
            <input id="name" name="name" />

            <label htmlFor="position">Position</label>
            <input id="position" name="position" />
        </form>
    );
};

export default Form;
