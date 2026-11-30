# From Code to Cloud

A simple portfolio website, and a step-by-step guide to put it online with AWS (Amazon S3 and CloudFront). It is made for beginners. You don't need any coding experience.

![Portfolio preview](images/preview-home.png)

Use it for an internship application, a hackathon demo, a club page, or just to test an idea with real people.

## What you will do

1. Run the website on your computer.
2. Put your own details in it.
3. Put it online with AWS and get a link you can share.

## How it works

![Your files sit in a private S3 bucket. CloudFront shows them to visitors.](images/architecture.svg)

Your files are stored in a private S3 bucket. CloudFront reads them and shows your site to visitors over a safe link.

## What's in this repo

```
site/        the website (this is the part you put online)
  index.html   the home page
  404.html     the "page not found" page
  css/         the styling
  js/
    profile.js   your details. Edit this file.
    main.js      builds the page from profile.js
    theme.js     the light and dark switch
  assets/      the icon, and your own images
examples/    ready-made profile.js files to copy from
images/      pictures used in this README
```

## Words you'll see

| Word | Meaning |
|---|---|
| Amazon S3 | Online storage for files. |
| Bucket | A folder in S3. Its name must be unique in all of AWS. |
| CloudFront | Gives your site a safe `https://` link and makes it load fast. |
| Region | The place in the world where AWS keeps your files. Pick one near you. |
| MFA | A code from your phone, used as a second step when you sign in. |

## Step 1: Run it on your computer

Download this repo (green **Code** button, then **Download ZIP**) and unzip it. Then:

- Open `site/index.html` in your browser, or
- If you have Python, run `cd site` then `python3 -m http.server 8000` and open <http://localhost:8000>.

## Step 2: Make it yours

Open `site/js/profile.js` in any text editor. Change the name, role, about text, links, skills and projects. Save the file and refresh the browser.

- The sample profile is made up. Change anything that isn't true for you.
- Each project has a `link`. Use the project's GitHub repo. If it has no repo yet, link your GitHub profile, or leave it empty and the button will hide.
- Leave `email` empty if you don't want to share it.
- Want a different look? Copy one of the files in `examples/` over `profile.js`.
- The main colour is `--accent` at the top of `site/css/style.css`.

Everything in `site/` becomes public once it's online. Never put passwords or private details in it.

## Step 3: Set up your AWS account

Use your own account.

1. Sign up at <https://aws.amazon.com/free> and choose the **Free plan**. AWS asks for a card to check your identity.
2. **Turn on MFA.** Click your account name (top right), choose **Security credentials**, then **Assign MFA device** and follow the steps.
3. **Set a spending alert.** Open **Billing and Cost Management**, then **Budgets**, then **Create budget**. Choose **Use a template (simplified)** and then **Zero spend budget**. AWS will email you if anything starts costing money.
4. Choose a region in the top-right menu. For Nepal, **Asia Pacific (Mumbai)** is a good choice. Stay in it for the whole guide.

To keep this free: stay on the Free plan, never click **Upgrade**, and don't buy a domain name. Rules can change, so check <https://aws.amazon.com/free>.

## Step 4: Put your site on AWS

The AWS console changes now and then. If a button has moved, follow the same idea. The official guide is [here](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStartedAccessingDistributions.html).

### 4.1 Create a bucket

1. Search for **S3** and open it, then choose **Create bucket**.
2. Give it a unique name in lowercase, for example `yourname-portfolio-2026`.
3. Leave **Block all public access** turned on. Your files stay private, and CloudFront will be the only one allowed to read them.
4. Choose **Create bucket**.

### 4.2 Upload your site

1. Open your bucket and choose **Upload**.
2. On your computer, open the `site` folder, select everything inside it, and drag it into the upload area.
3. Choose **Upload**.

Drag in the files inside `site`, not the `site` folder itself. Otherwise your home page ends up in the wrong place.

### 4.3 Create the CloudFront link

1. Search for **CloudFront** and open it, then choose **Create distribution**.
2. If it offers a pricing plan, choose **Free**.
3. Enter a name, then choose **Single website or app** and **Next**.
4. For **Origin type** choose **Amazon S3**, then **Browse S3** and pick your bucket.
5. Under **Settings** choose **Use recommended origin settings**.
6. Choose **Next**. Skip any extra security protections, you don't need them. Choose **Next** and then **Create distribution**.

### 4.4 Tell CloudFront your home page

1. Open your distribution, go to the **General** tab, and under **Settings** choose **Edit**.
2. Set **Default root object** to `index.html` and save.

### 4.5 Open your site

On the **General** tab, copy the **Distribution domain name**. It looks like `d1234abcd.cloudfront.net`. Wait until **Last modified** shows a date instead of *Deploying*, which takes a few minutes. Then open `https://` followed by that name.

Your site is online. Send the link to a friend and ask what they think.

**Optional, a friendly 404 page:** in your distribution, open the **Error pages** tab and create a custom error response for error codes `403` and `404`. Set the page path to `/404.html` and the response code to `404`.

## Update your site

1. Upload the changed files to your bucket and replace the old ones.
2. In CloudFront, open your distribution, go to **Invalidations**, choose **Create invalidation**, and enter `/*`.

The second step makes CloudFront forget its saved copies, so everyone sees the new version.

## Clean up

When you're done, remove what you don't need.

1. In CloudFront, open your distribution. If it shows a pricing plan, cancel the plan first. Then choose **Disable**, wait, and choose **Delete**.
2. In S3, select your bucket, choose **Empty**, and then **Delete**.

## Something went wrong?

| Problem | What to do |
|---|---|
| `AccessDenied` on your link | Set the **Default root object** to `index.html` (step 4.4). |
| Your site shows the old version | Create an invalidation for `/*`, then refresh with Ctrl+Shift+R. |
| The page has no colours | Check that the folders are named `css` and `js`, in small letters. |
| Bucket name already exists | Bucket names are shared by everyone. Add some numbers. |
| Can't delete CloudFront or the bucket | Disable CloudFront first, and empty the bucket first. |

## Questions

**Will it cost money?** A small site like this is usually free or very cheap, and the Free plan does not charge you. Check the current terms on the AWS pricing pages.

**Can I get a custom domain?** Yes, but a domain name costs a yearly fee, so it's optional.

**What can I build next?** A contact form with AWS Lambda, a visitor counter with DynamoDB, or your own domain with Route 53.

## Contributing

Found a mistake or a confusing step? Please open an issue or a pull request.
