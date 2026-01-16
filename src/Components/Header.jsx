import Container from "./Container"
import Flex from "./Flex"


const Header = () => {
  return (
    <>
        <div className="w-full py-3 bg-black text-white">
            <Container>
                <Flex className='justify-center gap-15'>
                    <div className="w-[75%]">
                        <Flex className='block'>
                            <p className="ml-auto">Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
                            <a>ShopNow</a>
                        </Flex>
                    </div>
                    <div className="w-[25%]">
                        <select className="block ml-auto" name="language">
                            <option value="English" className="text-black">English</option>
                            <option value="Bangla" className="text-black">Bangla</option>
                            <option value="Arabic" className="text-black">Arabic</option>
                        </select>
                    </div>
                </Flex>
            </Container>
        </div>
    </>
  )
}

export default Header