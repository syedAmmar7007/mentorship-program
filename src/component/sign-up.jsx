import { useRef } from "react";
import { Card, Form, Button } from "react-bootstrap";

const SignUp = () => {

    const emailRef = useRef();
    const passwordRef = useRef();
    const passwordConfirmRef = useRef();

    return (
      <>
        <Card>
          <Card.Body>
            <h2 className="text-center mb-4">Sign Up</h2>
            <Form>
              <Form.Group id="email">
                <Form.Label className="mt-4">Email</Form.Label>
                <Form.Control type="email" ref={emailRef} required />
              </Form.Group>
              <Form.Group id="password">
                <Form.Label className="mt-3">password</Form.Label>
                <Form.Control type="password" ref={passwordRef} required />
              </Form.Group>
              <Form.Group id="password-confirm">
                <Form.Label className="mt-3">password Confirmation</Form.Label>
                <Form.Control
                  type="password-confirm"
                  ref={passwordConfirmRef}
                  required
                />
              </Form.Group>
              <Button type="submit" className="w-100 mt-5">
                Sign Up
              </Button>
            </Form>
          </Card.Body>
        </Card>
        <div className="w-100 text-center mt-2">
          Already have an account? Log In
        </div>
      </>
    );
}

export default SignUp;