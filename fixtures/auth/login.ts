export const PositiveLoginTestCases = {
  Email: [
    {
      value: "supreeth.sanigarapu@recordent.com",
      type: "Should not be empty",
      error: "",
      errorFieldId: "email-mobile-input"
    },
  ],
    Mobile: [
      {
        value: "7989425824",
        type: "Should not be empty",
        error: "",
        errorFieldId: "email-mobile-input"
      }
    ]
}

export const emailMobileTestCases = {
  ClientSide: {
    Email: [
      {
        value: null,
        type: "Should not be empty",
        error: "Email is required",
        errorFieldId: "email_mobile-null_error"
      },
      {
        value: "AbcdefGhijkLmnopQrstuvwxyz1234567890_^%$#abjuiokjlmnasdertywerilgyuoznsdrio!{}fjalsniuoenrtuyaerpoiutnhnfl90874561!@#$%^&~alsirhnworuysn@gmail.com",
        type: "Should not have personal info length exceeds 64 characters",
        error: "Invalid Email ID Format. Please enter your Registered Email ID to login.",
        errorFieldId: "email_mobile-invalid_error"
      },
      {
        value: "test(test>1234@gmail.com",
        type: "Should not have invalid special characters in email",
        error: "Invalid Email ID Format. Please enter your Registered Email ID to login.",
        errorFieldId: "email_mobile-invalid_error"
      },
      {
        value: "test1234",
        type: "Should not have missing domain extension",
        error: "Invalid Email ID Format. Please enter your Registered Email ID to login.",
        errorFieldId: "email_mobile-invalid_error"
      },
      {
        value: "test1234@gmail",
        type: "Should not have missing domain extension",
        error: "Invalid Email ID Format. Please enter your Registered Email ID to login.",
        errorFieldId: "email_mobile-invalid_error"
      },
      {
        value: "test@gmailtoolongdomainnamethatexceedsthelimitof253charactersabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyz.com",
        type: "Should not have domain length exceeds 253 characters",
        error: "Invalid Email ID Format. Please enter your Registered Email ID to login.",
        errorFieldId: "email_mobile-invalid_error"
      },
      {
        value: "test@1234@gmail.com",
        type: "Should not have multiple @ symbols in email",
        error: "Invalid Email ID Format. Please enter your Registered Email ID to login.",
        errorFieldId: "email_mobile-invalid_error"
      }
    ],

    Mobile: [
      {
        value: null,
        type: "Should not be empty",
        error: "Mobile is required",
        errorFieldId: "email_mobile-invalid_error"
      },
      {
        value: "9123456abcd",
        type: "Should not have alphabets",
        error: "Invalid Email ID Format. Please enter your Registered Email ID to login.",
        errorFieldId: "email_mobile-invalid_error"
      },
      {
        value: "912@456abc#",
        type: "Should not have special characters",
        error: "Invalid Email ID Format. Please enter your Registered Email ID to login.",
        errorFieldId: "email_mobile-invalid_error"
      },
      {
        value: "98765431",
        type: "Should not have less than 10 digits",
        error: "Invalid Mobile Number Format. Please enter your 10-digit Registered Mobile Number to login.",
        errorFieldId: "mobile-invalid_error"
      },
      {
        value: "1234567890",
        type: "Should starts with 6,7,8,9",
        error: "Invalid Mobile Number Format. Please enter your 10-digit Registered Mobile Number to login.",
        errorFieldId: "mobile-invalid_error"
      }
    ]
  },

  ServerSide: {
    Email: [
      {
        value: "test123@gmail.com",
        type: "Should exist in our records",
        error: "This Email ID doesn’t exist in our records. Please enter your Registered Email ID to login.",
        errorFieldId: "email-not_Found_error"
      },
      {
        value: "test@gmail.com",
        type: "Should not verified email and password not set",
        error: "You have neither set your password, not verified your email yet.  To set password and to verify email, sign in with OTP.",
        errorFieldId: "email-not_verified_without_pass_error"
      },
      {
        value: "prtemp223@recordent.com",
        type: "Should not verified email but trying to login with email and password",
        error: "This Email ID doesn’t exist in our records. Please enter your Registered Email ID to login.",
        errorFieldId: "email-not_Found_error"
      },
    ],

    Mobile: [
      {
        value: "9640842849",
        type: "Should exist in our records",
        error: "This Mobile Number doesn’t exist in our records. Please enter your 10-digit Registered Mobile Number to login.",
        errorFieldId: "mobile-not_Found_error"
      }
    ]
  }
};

export const passwordTestCases = {
  ClientSide: [
    {
      value: "invalid",
      type: "Invalid password format",
      error: "Invalid Password. Please enter the Registered Password to login.",
      errorFieldId: "password-invalid_error"
    },
    {
      value: "",
      type: "Password should not be empty",
      error: "Password field Empty. Please enter your Password to login.",
      errorFieldId: "password-empty_error"
    }
  ],
}