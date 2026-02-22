import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { CheckIcon, Copy, FileDown, Download } from "lucide-react";

function App() {
  const [step, setStep] = useState("aws");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    accessKeyId: "",
    secretAccessKey: "",
    region: "ap-south-1",
    repoUrl: "",
  });

  const [responseData, setResponseData] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(0);
  const [lineHeight, setLineHeight] = useState(0);

  const intervalRef = useRef(null);

  const stepsData = [
    {
      title: "Retrieving Latest Amazon Linux AMI",
      desc: "Fetching base image",
    },
    { title: "Configuring Network & Security", desc: "Applying VPC rules" },
    { title: "Validating Credentials", desc: "Checking IAM permissions" },
    { title: "Provisioning EC2 Instance", desc: "Launching compute" },
    { title: "Installing Dependencies", desc: "Docker & Git setup" },
    { title: "Cloning Repository", desc: "Pulling source code" },
    { title: "Building Container", desc: "Deploying application" },
    { title: "Finalizing Deployment", desc: "Returning metadata" },
  ];

  /* ---------------- INSTANCE CREATION ---------------- */

  const createInstance = async () => {
    try {
      setStep("progress");
      setActiveStep(0);
      setCompletedSteps(0);
      setLineHeight(0);
      startProgressAnimation();

      const res = await axios.post(
        "https://aws-ec2-automation-server.onrender.com/create-instance",
        form,
      );
      // const res = await new Promise((resolve, reject) => {
      //   setTimeout(() => {
      //     resolve([]);
      //   }, 300000000);
      // });

      setResponseData(res.data);
      clearInterval(intervalRef.current);

      let finish = setInterval(() => {
        setLineHeight((prev) => {
          if (prev >= 100) {
            clearInterval(finish);
            setCompletedSteps(stepsData.length);
            setActiveStep(stepsData.length);
            setTimeout(() => setStep("success"), 800);
            return 100;
          }
          return prev + 2;
        });
      }, 20);
    } catch (err) {
      clearInterval(intervalRef.current);
      alert("Error occurred");
      setStep("form");
    }
  };

  /* ---------------- PROGRESS ANIMATION ---------------- */

  const startProgressAnimation = () => {
    intervalRef.current = setInterval(() => {
      setLineHeight((prev) => (prev >= 90 ? prev : prev + 0.5));
    }, 40);
  };

  useEffect(() => {
    const stepSize = 100 / stepsData.length;
    const calculatedStep = Math.floor(lineHeight / stepSize);

    if (calculatedStep > activeStep) setActiveStep(calculatedStep);
    if (activeStep > completedSteps) setCompletedSteps(activeStep);
  }, [lineHeight, activeStep]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(responseData, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#131920] text-white">
      {/* HEADER */}
      <header className="flex justify-between items-center px-12 py-6 border-b border-gray-800">
        <h1
          onClick={() => setStep("aws")}
          className="text-3xl font-bold tracking-wider text-[#ff9900] select-none cursor-pointer"
        >
          Uzer.
        </h1>

        <div className="flex items-center gap-8 text-gray-300">
          <a
            href="https://uzerqureshi-portfolio.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#ff9900] transition"
          >
            Portfolio
          </a>

          <a
            href="https://github.com/08Uzair"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#ff9900] transition"
          >
            Github
          </a>

          <a
            href="https://www.linkedin.com/in/uzairqureshi0803/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#ff9900] transition"
          >
            Linkedin
          </a>

          <a
            href="/Mohammad_Uzer_Qureshi_CV.pdf"
            download
            className="flex items-center gap-2 px-5 py-2 bg-[#ff9900] text-black font-semibold rounded-lg hover:scale-105 transition shadow-lg shadow-[#ff9900]/30"
          >
            <Download size={18} /> Resume
          </a>
        </div>
      </header>

      <div className="flex h-[calc(100vh-88px)]">
        {/* LEFT SECTION */}
        <div className="w-1/2 flex flex-col justify-center px-20">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-bold leading-tight"
          >
            Automated Cloud <br />
            <span className="text-[#ff9900]">Deployment</span>
          </motion.h1>

          <p className="mt-6 text-gray-400 max-w-md">
            Launch EC2 instances and deploy containerized applications in one
            seamless automated workflow.
          </p>

          <div className="mt-10">
            {step == "aws" || step == "success" ? (
              <>
                {" "}
                <button
                  onClick={() => setStep("form")}
                  className="px-8 py-4 bg-[#ff9900] text-black font-bold rounded-xl hover:scale-105 transition shadow-xl shadow-[#ff9900]/30"
                >
                  {step == "success"
                    ? " Launch New Instance"
                    : "Deploy Instance"}{" "}
                </button>
              </>
            ) : (
              <>
                {" "}
                <button
                  onClick={() => setStep("form")}
                  className="px-8 py-4 bg-[#f906] text-black font-bold rounded-xl  transition shadow-xl shadow-[#ff9900]/30 cursor-not-allowed"
                >
                  Deploy Instance
                </button>
              </>
            )}
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="w-1/2 flex items-center justify-center px-20 relative">
          <AnimatePresence mode="wait">
            {/* AWS SCREEN */}
            {step === "aws" && (
              <motion.div
                key="aws"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
                  alt="AWS"
                  className="w-60 mx-auto"
                />
                <p className="mt-6 text-gray-400">
                  Powered by AWS Infrastructure
                </p>
              </motion.div>
            )}

            {/* FORM */}
            {step === "form" && (
              <div className="flex items-center justify-center flex-col">
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#1b232b] p-10 rounded-2xl shadow-2xl w-[420px]"
                >
                  <h2 className="text-xl font-bold mb-6 text-[#ff9900]">
                    EC2 Configuration
                  </h2>

                  <input
                    placeholder="Access Key"
                    className="w-full mb-4 px-4 py-3 bg-[#131920] border border-gray-700 rounded-lg focus:border-[#ff9900] outline-none"
                    onChange={(e) =>
                      setForm({ ...form, accessKeyId: e.target.value })
                    }
                  />

                  <input
                    type="password"
                    placeholder="Secret Key"
                    className="w-full mb-4 px-4 py-3 bg-[#131920] border border-gray-700 rounded-lg focus:border-[#ff9900] outline-none"
                    onChange={(e) =>
                      setForm({ ...form, secretAccessKey: e.target.value })
                    }
                  />

                  <input
                    placeholder="GitHub Repo URL"
                    className="w-full mb-6 px-4 py-3 bg-[#131920] border border-gray-700 rounded-lg focus:border-[#ff9900] outline-none"
                    onChange={(e) =>
                      setForm({ ...form, repoUrl: e.target.value })
                    }
                  />

                  <button
                    onClick={createInstance}
                    className="w-full py-3 bg-[#ff9900] text-black font-bold rounded-lg hover:scale-105 transition shadow-lg shadow-[#ff9900]/30"
                  >
                    Create Instance
                  </button>
                </motion.div>
                <h4 className="text-[#ff9900] text-[10px] mt-2 ">
                  * None of your Access Key | Secret Key | Git Repo are Stored
                  our Databases *
                </h4>
              </div>
            )}

            {/* PROGRESS SECTION */}
            {step === "progress" && (
              <motion.div
                key="progress"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative flex flex-col gap-10 w-full pl-14"
              >
                {/* Background line */}
                <div className="absolute left-[75px] top-1 bottom-0 w-1 bg-gray-700 rounded"></div>

                {/* Animated line */}
                <div
                  className="absolute left-[75px] top-1 w-1 bg-[#ff9900] rounded transition-all duration-200"
                  style={{ height: `${lineHeight}%` }}
                ></div>

                {stepsData.map((item, index) => (
                  <div key={index} className="flex items-start gap-6">
                    <div className="relative w-10 h-10 flex border-2 border-gray-600 rounded-full items-center justify-center bg-[#131920]">
                      {activeStep === index && completedSteps <= index && (
                        <div className="absolute w-10 h-10 rounded-full border-4 border-[#ff9900] border-t-transparent animate-spin shadow-[0_0_20px_#ff9900]"></div>
                      )}

                      {completedSteps > index && (
                        <CheckIcon className="text-[#ff9900] w-6 h-6 animate-pulse" />
                      )}
                    </div>

                    <div>
                      <p
                        className={`font-semibold ${
                          activeStep === index
                            ? "text-[#ff9900]"
                            : "text-gray-300"
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* SUCCESS */}
            {step === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center  border-[0.8px] border-gray-600 px-10 py-16 rounded-xl bg-gray-900"
              >
                <h2 className="text-3xl font-bold text-[#ff9900] mb-6">
                  Deployment Successful
                </h2>

                <div className="relative bg-[#0e1a27]  border-[0.8px] border-gray-600 p-6 rounded-xl text-green-400 max-w-lg">
                  <button
                    onClick={copyToClipboard}
                    className="absolute top-3 right-3"
                  >
                    {!copied ? (
                      <Copy />
                    ) : (
                      <CheckIcon className="text-[#ff9900]" />
                    )}
                  </button>
                  <pre className="text-sm text-left overflow-auto max-h-64">
                    {JSON.stringify(responseData, null, 2)}
                  </pre>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default App;
