export const getBtoaByText = (response: Response): Promise<string> =>
  response.text().then((value) => btoa(value));

export const getBtoaByFile = (response: Response): Promise<string> =>
  response.blob().then(
    (blob) =>
      new Promise((resolve) => {
        const reader = new FileReader();

        reader.onloadend = () => {
          const base64String = reader.result!.toString().split(",")[1];

          resolve(base64String);
        };

        reader.readAsDataURL(blob);
      })
  );
