import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)

function Register() {
    return (
        <div className="animate-fade-in bg-gray-800 bg-opacity-80 p-8 rounded-xl shadow-custom border border-gray-700 backdrop-blur-sm w-full max-w-md">
            <div className="text-center mb-8">
                <div className="inline-block p-3 bg-gradient rounded-full mb-4">
                    <FontAwesomeIcon icon="fas fa-user-plus" size='lg' className='text-3xl text-white' beatFade />
                </div>
                <h1 className="text-3xl font-bold text-white">ProjectWise Sign Up</h1>
                <p className="text-gray-300 mt-2">Create a new account</p>
            </div>

            <form>
                <div className="mb-4">
                    <label for="username" className="block text-gray-300 text-sm font-medium mb-2">Username</label>
                    <div class="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <FontAwesomeIcon icon="fas fa-user" className='text-gray-500'/>
                        </div>
                        <input type="text" id="username" name="username" 
                            className="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                            placeholder="Choose a username" required />
                    </div>
                </div>

                <div className="mb-4">
                    <label for="name" className="block text-gray-300 text-sm font-medium mb-2">Full Name</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <FontAwesomeIcon icon="fas fa-id-card" className='text-gray-500'/>
                        </div>
                        <input type="text" id="name" name="name" 
                            className="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                            placeholder="Enter your full name" required />
                    </div>
                </div>

                <div className="mb-4">
                    <label for="password" class="block text-gray-300 text-sm font-medium mb-2">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <FontAwesomeIcon icon="fas fa-lock" className='text-gray-500'/>
                        </div>
                        <input type="password" id="password" name="password" 
                            className="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                            placeholder="Create a password" required />
                    </div>
                </div>

                <div className="mb-6">
                    <label for="confirm_password" className="block text-gray-300 text-sm font-medium mb-2">Confirm Password</label>
                    <div className="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <FontAwesomeIcon icon="fas fa-check-double" className='text-gray-500'/>
                        </div>
                        <input type="password" id="confirm_password" name="confirm_password" 
                            className="w-full pl-10 pr-3 py-3 bg-gray-700 bg-opacity-50 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" 
                            placeholder="Confirm your password" required />
                    </div>
                </div>

                <div className="mb-6">
                    <button type="submit" 
                        className="w-full bg-gradient text-white py-3 px-4 rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 font-medium shadow-lg transform hover:-translate-y-0.5">
                        <FontAwesomeIcon icon="fas fa-user-plus" class="mr-2"/> Register
                    </button>
                </div>

                <div className="text-center text-sm text-gray-400">
                    Already have an account?
                    <a href="/" className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"> Sign in</a>
                </div>
            </form>
        </div>
    );
}

export default Register;
